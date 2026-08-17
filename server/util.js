import { randomBytes, randomUUID } from 'node:crypto';

/** Ambiguous characters (0/O, 1/I) are left out so codes are easy to read aloud. */
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function roomCode(length = 4) {
  const bytes = randomBytes(length);
  let out = '';
  for (let i = 0; i < length; i += 1) out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  return out;
}

export const uid = () => randomUUID();

export function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const pick = (list) => list[Math.floor(Math.random() * list.length)];

/** Take `n` distinct items; if the pool is smaller, returns the whole shuffled pool. */
export const sample = (list, n) => shuffle(list).slice(0, n);

export const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

export function now() {
  return Date.now();
}
