/**
 * Constants shared verbatim between the server and the browser client.
 * The client imports this file directly (it is served as a static ES module),
 * so it must stay dependency-free and side-effect free.
 */

export const POINTS = { easy: 100, medium: 200, hard: 400 };

/** Point value -> difficulty bucket. */
export const DIFFICULTY_BY_VALUE = { 100: 'easy', 200: 'medium', 400: 'hard' };

/** A board column always looks like this, top to bottom. */
export const COLUMN_VALUES = [100, 100, 200, 200, 400, 400];

export const CATEGORIES_PER_GAME = 6;
export const MAX_TEAMS = 4;
export const MIN_TEAMS = 2;
export const MAX_PLAYERS = 40;

export const TEAM_PRESETS = [
  { emoji: '🦁', color: '#f6b93b', name: { en: 'Lions', ar: 'الأسود' } },
  { emoji: '🦅', color: '#4aa8ff', name: { en: 'Falcons', ar: 'الصقور' } },
  { emoji: '🐉', color: '#8b5cf6', name: { en: 'Dragons', ar: 'التنانين' } },
  { emoji: '🦈', color: '#22d3a7', name: { en: 'Sharks', ar: 'القروش' } },
];

/** Every mini-game the board (or the final round) can serve. */
export const MINI_GAMES = {
  wager: { icon: '🎲', timer: 45, reward: 'wager' },
  steal: { icon: '🥷', timer: 30, reward: 'tile' },
  countdown: { icon: '⏱️', timer: 60, reward: 320 },
  emoji: { icon: '🧪', timer: 40, reward: 200 },
  higherlower: { icon: '📊', timer: 30, reward: 200 },
  blinddraw: { icon: '🎴', timer: 40, reward: 'tile' },
  scramble: { icon: '🔤', timer: 30, reward: 150 },
  oddoneout: { icon: '🚫', timer: 30, reward: 150 },
  tfstreak: { icon: '🪜', timer: 20, reward: 'ladder' },
  rapidfire: { icon: '⚡', timer: 60, reward: 50 },
};

/** True/False Streak ladder — value of each rung, resets to rung 0 on a miss. */
export const STREAK_LADDER = [50, 75, 100, 150, 200];

/** Countdown Chain: how many correct items are needed for the full reward. */
export const CHAIN_TARGET = 8;

export const PHASES = {
  LOBBY: 'lobby',
  SETUP: 'setup',
  BOARD: 'board',
  TILE: 'tile',
  FINAL: 'final',
  PODIUM: 'podium',
};

/** Sub-states used while a tile is being played out. */
export const TILE_STEPS = {
  WAGER: 'wager', // team is entering a bet
  BRIEF: 'brief', // mini-game rules card
  ASK: 'ask', // question on screen, clock running
  STEAL: 'steal', // opened up to the next team for half value
  REVEAL: 'reveal', // answer shown, scores applied
};

export const FINAL_STEPS = {
  CATEGORY: 'category', // final category announced
  WAGER: 'wager', // secret bets
  ASK: 'ask',
  REVEAL: 'reveal',
};

export const DEFAULT_CONFIG = {
  answerMode: 'devices', // 'devices' = players buzz on phones, 'host' = one screen, host judges
  stealEnabled: true,
  miniTiles: 6, // how many of the 36 board tiles become mini-games
  questionTimer: 30,
  finalRound: true,
  lang: 'en',
};

export const ROOM_CODE_LENGTH = 4;
export const ROOM_IDLE_MS = 1000 * 60 * 90; // rooms are reclaimed after 90 idle minutes
