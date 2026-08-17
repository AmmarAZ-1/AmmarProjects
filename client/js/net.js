/* global io */

/** Thin wrapper around the socket. The identity lives in localStorage so a
 *  refresh (or a phone locking itself) drops you straight back into your seat. */

const STORE = 'tt.seat';

export const socket = io({ transports: ['websocket', 'polling'] });

export function savedSeat() {
  try {
    return JSON.parse(localStorage.getItem(STORE) || 'null');
  } catch {
    return null;
  }
}

export function saveSeat(seat) {
  if (seat) localStorage.setItem(STORE, JSON.stringify(seat));
  else localStorage.removeItem(STORE);
}

export function hostGame({ name, lang }) {
  return new Promise((resolve) => socket.emit('host:create', { name, lang }, resolve));
}

export function joinGame({ code, name, playerId }) {
  return new Promise((resolve) => socket.emit('room:join', { code, name, playerId }, resolve));
}

export function act(type, payload = {}) {
  socket.emit('action', { type, payload });
}

export function react(emoji) {
  socket.emit('reaction', { emoji });
}

