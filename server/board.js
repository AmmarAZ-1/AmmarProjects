import { CATEGORY_BY_ID, CATEGORIES } from '../content/index.js';
import * as mini from '../content/minigames.js';
import { COLUMN_VALUES, MINI_GAMES, STREAK_LADDER, CHAIN_TARGET } from '../shared/constants.js';
import { pick, sample, shuffle, uid } from './util.js';

/**
 * Tile types that still need a board question. Everything else in MINI_GAMES
 * carries its own self-contained content.
 */
const QUESTION_TILES = new Set(['question', 'wager', 'steal', 'blinddraw']);

/** How much a tile pays out relative to its face value when the owner answers it. */
const VALUE_MULTIPLIER = { question: 1, steal: 1.5, blinddraw: 1.5 };

/** Mini-games that can be dropped onto a board tile, weighted by how often we want them. */
const BOARD_MINIS = [
  'wager', 'wager',
  'steal', 'steal',
  'blinddraw',
  'countdown',
  'emoji', 'emoji',
  'higherlower',
  'scramble',
  'oddoneout',
  'tfstreak',
  'rapidfire',
];

export function isQuestionTile(type) {
  return QUESTION_TILES.has(type);
}

export function tilePayout(type, value) {
  return Math.round(value * (VALUE_MULTIPLIER[type] ?? 1));
}

/**
 * Build the 6×6 board. `miniTiles` of the 36 tiles are converted into
 * mini-games; the 100-point row is left alone so the opening picks stay simple.
 */
export function buildBoard(categoryIds, { miniTiles = 6 } = {}) {
  const columns = categoryIds.map((categoryId) => {
    const cat = CATEGORY_BY_ID.get(categoryId);
    return {
      categoryId,
      icon: cat.icon,
      color: cat.color,
      name: cat.name,
      tiles: COLUMN_VALUES.map((value) => ({
        id: uid().slice(0, 8),
        value,
        type: 'question',
        used: false,
        wonBy: null,
      })),
    };
  });

  const candidates = [];
  columns.forEach((col, ci) => {
    col.tiles.forEach((tile, ti) => {
      if (tile.value > 100) candidates.push([ci, ti]);
    });
  });

  const minis = shuffle(BOARD_MINIS);
  sample(candidates, Math.min(miniTiles, candidates.length)).forEach(([ci, ti], i) => {
    columns[ci].tiles[ti].type = minis[i % minis.length];
  });

  return { columns };
}

/**
 * Draw a question from a category, avoiding anything already used in this room.
 * Choices are shuffled here — the content files always list the answer first.
 */
export function drawQuestion(categoryId, difficulty, usedKeys = new Set()) {
  const cat = CATEGORY_BY_ID.get(categoryId);
  const pool = cat[difficulty] ?? cat.easy;
  const fresh = pool.map((q, i) => ({ q, key: `${categoryId}:${difficulty}:${i}` })).filter((e) => !usedKeys.has(e.key));
  const chosen = pick(fresh.length ? fresh : pool.map((q, i) => ({ q, key: `${categoryId}:${difficulty}:${i}` })));
  usedKeys.add(chosen.key);

  const order = shuffle(chosen.q.en.c.map((_, i) => i));
  return {
    categoryId,
    categoryName: cat.name,
    categoryIcon: cat.icon,
    difficulty,
    prompt: { en: chosen.q.en.q, ar: chosen.q.ar.q },
    choices: {
      en: order.map((i) => chosen.q.en.c[i]),
      ar: order.map((i) => chosen.q.ar.c[i]),
    },
    answer: order.indexOf(chosen.q.a),
  };
}

/** Normalise a typed answer so Arabic spelling variants and casing do not matter. */
export function normalise(text) {
  return String(text ?? '')
    .trim()
    .toLowerCase()
    .replace(/[ً-ْٰ]/g, '') // Arabic diacritics
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[\s‏‎_-]/g, '');
}

function shuffledChoiceSet(en, ar, answerIndex = 0) {
  const order = shuffle(en.map((_, i) => i));
  return {
    choices: { en: order.map((i) => en[i]), ar: order.map((i) => ar[i]) },
    answer: order.indexOf(answerIndex),
  };
}

/**
 * Build the payload for a self-contained mini-game. The returned object holds
 * both a public part (sent to everyone) and `secret` (kept on the server until
 * the reveal).
 */
export function makeMini(kind) {
  const meta = MINI_GAMES[kind];

  if (kind === 'emoji') {
    const item = pick(mini.emojiFormulas);
    const { choices, answer } = shuffledChoiceSet(item.en.c, item.ar.c);
    return { kind, timer: meta.timer, public: { emoji: item.emoji, choices }, secret: { answer } };
  }

  if (kind === 'oddoneout') {
    const item = pick(mini.oddOneOut);
    const { choices, answer } = shuffledChoiceSet(item.en.items, item.ar.items);
    return {
      kind,
      timer: meta.timer,
      public: { choices },
      secret: { answer, reason: { en: item.en.reason, ar: item.ar.reason } },
    };
  }

  if (kind === 'scramble') {
    const item = pick(mini.scrambleWords);
    return {
      kind,
      timer: meta.timer,
      public: {
        letters: { en: shuffle([...item.en.word]), ar: shuffle([...item.ar.word]) },
        hint: { en: item.en.hint, ar: item.ar.hint },
        length: { en: item.en.word.length, ar: item.ar.word.length },
      },
      secret: { word: { en: item.en.word, ar: item.ar.word } },
    };
  }

  if (kind === 'higherlower') {
    const item = pick(mini.higherLower);
    return {
      kind,
      timer: meta.timer,
      public: {
        shown: { en: item.en.a, ar: item.ar.a },
        hidden: { en: item.en.b, ar: item.ar.b },
        unit: { en: item.en.unit, ar: item.ar.unit },
        shownValue: item.av,
      },
      secret: { hiddenValue: item.bv, answer: item.bv > item.av ? 'higher' : 'lower' },
    };
  }

  if (kind === 'tfstreak') {
    const items = sample(mini.trueFalse, STREAK_LADDER.length);
    return {
      kind,
      timer: meta.timer,
      public: {
        ladder: STREAK_LADDER,
        total: items.length,
        index: 0,
        banked: 0,
        statement: { en: items[0].en, ar: items[0].ar },
      },
      secret: { items },
    };
  }

  if (kind === 'rapidfire') {
    const items = sample(mini.rapidFire, 14).map((item) => {
      const { choices, answer } = shuffledChoiceSet(item.en.c, item.ar.c);
      return { prompt: { en: item.en.q, ar: item.ar.q }, choices, answer };
    });
    return {
      kind,
      timer: meta.timer,
      public: {
        index: 0,
        hits: 0,
        total: items.length,
        perQuestion: meta.reward,
        question: { prompt: items[0].prompt, choices: items[0].choices },
      },
      secret: { items },
    };
  }

  if (kind === 'countdown') {
    const item = pick(mini.countdownChains);
    return {
      kind,
      timer: meta.timer,
      public: {
        prompt: { en: item.en.prompt, ar: item.ar.prompt },
        target: CHAIN_TARGET,
        counted: 0,
        perItem: Math.round(meta.reward / CHAIN_TARGET),
      },
      secret: { examples: { en: item.en.examples, ar: item.ar.examples } },
    };
  }

  if (kind === 'blinddraw') {
    // Three face-down cards; the team commits to one before seeing anything.
    const cards = sample(CATEGORIES, 3).map((c) => ({ id: c.id, icon: c.icon, color: c.color, name: c.name }));
    return { kind, timer: meta.timer, public: { cards, chosen: null }, secret: {} };
  }

  return { kind, timer: meta?.timer ?? 30, public: {}, secret: {} };
}

