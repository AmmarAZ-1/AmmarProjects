/**
 * End-to-end smoke test: drives a full game over real sockets.
 *
 *   node server/index.js &
 *   node scripts/simulate.js [--mode host|devices]
 *
 * It plays every tile on the board, answers whatever mini-game turns up, runs
 * the final wager round and asserts the game reaches the podium. Any state the
 * bots do not know how to advance is reported as a stall, which is what makes
 * this useful: it fails loudly on an unreachable step rather than hanging.
 */

import { io } from 'socket.io-client';

const URL = process.env.URL || 'http://localhost:3000';
const mode = process.argv.includes('--mode') ? process.argv[process.argv.indexOf('--mode') + 1] : 'devices';
const TEAMS = 4;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = (msg) => {
  console.error(`✗ ${msg}`);
  process.exit(1);
};

function connect(name) {
  return new Promise((resolve) => {
    const socket = io(URL, { transports: ['websocket'] });
    socket.on('connect', () => resolve({ socket, name, state: null, id: null }));
  });
}

function track(client) {
  client.socket.on('state', (s) => {
    client.state = s;
  });
  client.socket.on('seated', (seat) => {
    client.id = seat.playerId;
  });
}

const act = (client, type, payload = {}) => client.socket.emit('action', { type, payload });

async function until(fn, label, timeout = 8000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    if (fn()) return true;
    await wait(40);
  }
  fail(`timed out waiting for ${label}`);
  return false;
}

const main = async () => {
  const host = await connect('Host');
  track(host);
  const created = await new Promise((r) => host.socket.emit('host:create', { name: 'Host', lang: 'en' }, r));
  if (!created?.ok) fail('could not create a room');
  const code = created.code;
  console.log(`· room ${code} (mode: ${mode})`);

  const players = [];
  if (mode === 'devices') {
    for (let i = 0; i < TEAMS; i += 1) {
      const p = await connect(`P${i + 1}`);
      track(p);
      const res = await new Promise((r) => p.socket.emit('room:join', { code, name: `Player ${i + 1}` }, r));
      if (!res?.ok) fail(`player ${i + 1} could not join`);
      players.push(p);
    }
  }

  await until(() => host.state, 'the first state broadcast');
  act(host, 'config:set', { answerMode: mode, miniTiles: 10 });
  act(host, 'team:add');
  act(host, 'team:add');
  await wait(120);

  // Spread the players one per team so every team is staffed.
  if (mode === 'devices') {
    const teamIds = host.state.teams.map((t) => t.id);
    players.forEach((p, i) => act(p, 'team:choose', { teamId: teamIds[i % teamIds.length] }));
    await wait(200);
  }

  act(host, 'category:random');
  await wait(100);
  act(host, 'game:start');
  await until(() => host.state.phase === 'board', 'the board');
  console.log(`· board built: ${host.state.board.columns.map((c) => c.categoryId).join(', ')}`);

  const seen = new Set();
  let guard = 0;

  const driverFor = (teamId) => {
    if (mode !== 'devices') return host;
    return players.find((p) => host.state.players.find((x) => x.id === p.id)?.teamId === teamId) ?? host;
  };

  while (host.state.phase !== 'final' && host.state.phase !== 'podium') {
    guard += 1;
    if (guard > 900) fail('the board never emptied');
    const s = host.state;

    if (s.phase === 'board') {
      const tile = s.board.columns.flatMap((c) => c.tiles).find((t) => !t.used);
      if (!tile) {
        await wait(60);
        continue;
      }
      act(driverFor(s.turn.teamId), 'tile:open', { tileId: tile.id });
      await wait(90);
      continue;
    }

    const a = s.active;
    if (!a) {
      await wait(60);
      continue;
    }
    seen.add(a.type);
    const answering = a.step === 'steal' ? a.stealTeamId : a.teamId;
    const driver = driverFor(answering);

    switch (a.step) {
      case 'wager':
        act(driver, 'wager:submit', { amount: 100 });
        break;
      case 'brief':
        if (a.type === 'blinddraw') act(driver, 'blind:pick', { index: 0 });
        else act(driver, 'mini:begin');
        break;
      case 'ask':
      case 'steal': {
        if (a.type === 'scramble') act(driver, 'answer:submit', { value: 'nonsense' });
        else if (a.type === 'higherlower') act(driver, 'answer:submit', { value: 'higher' });
        else if (a.type === 'tfstreak') act(driver, 'answer:submit', { value: Math.random() > 0.5 });
        else if (a.type === 'rapidfire') act(driver, 'answer:submit', { value: 0 });
        else if (a.type === 'countdown') {
          act(driver, 'answer:submit', { value: 1 });
          act(host, 'host:judge', { correct: true });
        } else {
          act(driver, 'answer:submit', { value: Math.floor(Math.random() * 4) });
          if (mode === 'host') {
            await wait(60);
            act(host, 'host:judge', { correct: Math.random() > 0.5 });
          }
        }
        break;
      }
      case 'reveal':
        act(host, 'turn:next');
        break;
      default:
        fail(`unknown tile step "${a.step}"`);
    }
    await wait(70);
  }

  console.log(`· mini-games exercised: ${[...seen].sort().join(', ')}`);

  await until(() => host.state.phase === 'final', 'the final round');
  act(host, 'final:begin');
  await until(() => host.state.final.step === 'wager', 'final wagering');
  for (const team of host.state.teams) {
    act(driverFor(team.id), 'final:wager', { teamId: team.id, amount: 200 });
  }
  await until(() => host.state.final.step === 'ask', 'the final question');
  if (host.state.final.wagers !== undefined) fail('final wagers leaked before the reveal');
  for (const team of host.state.teams) {
    act(driverFor(team.id), 'final:answer', { teamId: team.id, choice: Math.floor(Math.random() * 4) });
  }
  await until(() => host.state.final.step === 'reveal', 'the final reveal');
  act(host, 'game:finish');
  await until(() => host.state.phase === 'podium', 'the podium');

  const standings = [...host.state.teams].sort((a, b) => b.score - a.score);
  console.log('· final scores:', standings.map((t) => `${t.emoji} ${t.name.en} ${t.score}`).join('  |  '));

  const expected = ['wager', 'steal', 'blinddraw', 'countdown', 'emoji', 'higherlower', 'scramble', 'oddoneout', 'tfstreak', 'rapidfire'];
  const missed = expected.filter((k) => !seen.has(k));
  console.log(`✓ full game completed in ${guard} steps${missed.length ? ` (not drawn this run: ${missed.join(', ')})` : ''}`);

  host.socket.close();
  players.forEach((p) => p.socket.close());
  process.exit(0);
};

main().catch((err) => fail(err.stack || String(err)));
