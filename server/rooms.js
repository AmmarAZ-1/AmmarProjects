import { Room } from './game.js';
import { ROOM_CODE_LENGTH, ROOM_IDLE_MS } from '../shared/constants.js';
import { roomCode } from './util.js';

const rooms = new Map();

export function createRoom(opts) {
  let code = roomCode(ROOM_CODE_LENGTH);
  while (rooms.has(code)) code = roomCode(ROOM_CODE_LENGTH);
  const room = new Room(code, opts);
  rooms.set(code, room);
  return room;
}

export function getRoom(code) {
  return rooms.get(String(code ?? '').toUpperCase().trim()) ?? null;
}

export function roomCount() {
  return rooms.size;
}

/** Reclaim rooms nobody has touched in a long while. */
export function sweep() {
  const cutoff = Date.now() - ROOM_IDLE_MS;
  for (const [code, room] of rooms) {
    if (room.touchedAt < cutoff) {
      room.clearTimer();
      rooms.delete(code);
    }
  }
}
