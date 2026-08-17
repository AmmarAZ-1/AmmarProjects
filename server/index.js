import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import express from 'express';
import QRCode from 'qrcode';
import { Server } from 'socket.io';

import { createRoom, getRoom, roomCount, sweep } from './rooms.js';
import { MAX_PLAYERS, PHASES } from '../shared/constants.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(express.static(path.join(root, 'client'), { extensions: ['html'] }));
app.use('/shared', express.static(path.join(root, 'shared')));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, rooms: roomCount(), uptime: Math.round(process.uptime()) });
});

/** Lets a player check a code before committing to a name. */
app.get('/api/room/:code', (req, res) => {
  const room = getRoom(req.params.code);
  if (!room) return res.status(404).json({ error: 'not_found' });
  res.json({
    code: room.code,
    phase: room.phase,
    lang: room.config.lang,
    players: room.players.size,
    joinable: room.phase !== PHASES.PODIUM,
  });
});

/** Join QR for the host screen — rendered server-side so the page stays offline-safe. */
app.get('/api/qr', async (req, res) => {
  const text = String(req.query.text ?? '').slice(0, 512);
  if (!text) return res.status(400).end();
  try {
    const svg = await QRCode.toString(text, {
      type: 'svg',
      margin: 1,
      errorCorrectionLevel: 'M',
      color: { dark: '#0b1020', light: '#ffffff' },
    });
    res.type('image/svg+xml').set('Cache-Control', 'public, max-age=3600').send(svg);
  } catch {
    res.status(500).end();
  }
});

function broadcast(room) {
  io.to(room.code).emit('state', room.toJSON());
}

function bind(room) {
  room.onChange = broadcast;
  return room;
}

io.on('connection', (socket) => {
  /** { code, playerId } once this socket belongs to a room. */
  let seat = null;

  const send = (event, payload) => socket.emit(event, payload);

  function attach(room, playerId) {
    seat = { code: room.code, playerId };
    socket.join(room.code);
    send('seated', { code: room.code, playerId, isHost: room.hostId === playerId });
    send('state', room.toJSON());
    broadcast(room);
  }

  socket.on('host:create', ({ name, lang } = {}, ack) => {
    const room = bind(createRoom({ lang }));
    const host = room.addPlayer({ name: name || 'Host', isHost: true });
    room.phase = PHASES.SETUP;
    room.randomiseCategories();
    attach(room, host.id);
    ack?.({ ok: true, code: room.code, playerId: host.id });
  });

  socket.on('room:join', ({ code, name, playerId } = {}, ack) => {
    const room = getRoom(code);
    if (!room) return ack?.({ error: 'not_found' });
    bind(room);

    const existing = playerId ? room.players.get(playerId) : null;
    if (existing) {
      existing.connected = true;
      if (name) existing.name = String(name).slice(0, 18).trim() || existing.name;
      attach(room, existing.id);
      return ack?.({ ok: true, code: room.code, playerId: existing.id, rejoined: true });
    }

    if (room.players.size >= MAX_PLAYERS) return ack?.({ error: 'full' });
    const player = room.addPlayer({ name });
    attach(room, player.id);
    return ack?.({ ok: true, code: room.code, playerId: player.id });
  });

  socket.on('action', (msg = {}) => {
    if (!seat) return;
    const room = getRoom(seat.code);
    if (!room) return;
    bind(room);
    const me = seat.playerId;
    const p = msg.payload ?? {};

    switch (msg.type) {
      /* lobby & setup */
      case 'team:add':
        if (me === room.hostId) room.addTeam();
        break;
      case 'team:remove':
        if (me === room.hostId) room.removeTeam(p.teamId);
        break;
      case 'team:rename':
        if (me === room.hostId || room.isOnTeam(me, p.teamId)) room.renameTeam(p.teamId, p.name);
        break;
      case 'team:choose':
        room.setPlayerTeam(me, p.teamId);
        break;
      case 'lang:set':
        if (me === room.hostId) room.setLang(p.lang);
        break;
      case 'config:set':
        if (me === room.hostId) room.setConfig(p);
        break;
      case 'category:toggle':
        if (me === room.hostId) room.toggleCategory(p.categoryId);
        break;
      case 'category:random':
        if (me === room.hostId) room.randomiseCategories();
        break;
      case 'game:start':
        if (me === room.hostId) room.start();
        break;
      case 'game:setup':
        room.toSetup(me);
        break;

      /* board play */
      case 'tile:open':
        room.openTile(me, p.tileId);
        return; // openTile emits on its own
      case 'wager:submit':
        room.submitWager(me, p.amount);
        return;
      case 'blind:pick':
        room.blindPick(me, p.index);
        return;
      case 'mini:begin':
        room.beginMini(me);
        return;
      case 'answer:submit':
        room.submitAnswer(me, p.value);
        return;
      case 'host:peek':
        room.hostPeek(me);
        return;
      case 'host:judge':
        room.hostJudge(me, p.correct);
        return;
      case 'turn:next':
        room.nextTurn(me);
        return;

      /* final round */
      case 'final:begin':
        room.finalBegin(me);
        return;
      case 'final:wager':
        room.finalWager(me, p.teamId, p.amount);
        return;
      case 'final:ask':
        room.finalAsk(me);
        return;
      case 'final:answer':
        room.finalAnswer(me, p.teamId, p.choice);
        return;
      case 'final:reveal':
        room.finalReveal(me);
        return;
      case 'game:finish':
        room.finish(me);
        return;
      case 'game:again':
        room.playAgain(me);
        return;

      default:
        return;
    }
    room.emit();
  });

  socket.on('reaction', ({ emoji } = {}) => {
    if (!seat) return;
    const room = getRoom(seat.code);
    if (!room) return;
    const player = room.players.get(seat.playerId);
    io.to(seat.code).emit('reaction', { emoji: String(emoji ?? '🎉').slice(0, 4), from: player?.name ?? '' });
  });

  socket.on('disconnect', () => {
    if (!seat) return;
    const room = getRoom(seat.code);
    if (!room) return;
    const player = room.players.get(seat.playerId);
    if (player) player.connected = false;
    broadcast(room);
  });
});

setInterval(sweep, 5 * 60 * 1000).unref();

const port = Number(process.env.PORT) || 3000;
server.listen(port, () => {
  console.log(`Team Trivia running on http://localhost:${port}`);
});
