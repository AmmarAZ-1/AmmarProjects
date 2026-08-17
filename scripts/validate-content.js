/**
 * Content sanity check: run with `npm run check`.
 * Catches the mistakes that are easy to make when hand-writing 300 questions —
 * a missing translation, a mismatched choice count, an answer index out of range.
 */

import { CATEGORIES } from '../content/index.js';
import * as mini from '../content/minigames.js';
import { COLUMN_VALUES, CATEGORIES_PER_GAME } from '../shared/constants.js';

const problems = [];
const fail = (where, msg) => problems.push(`${where}: ${msg}`);

const NEEDED = COLUMN_VALUES.reduce((acc, v) => {
  const key = v === 100 ? 'easy' : v === 200 ? 'medium' : 'hard';
  acc[key] = (acc[key] || 0) + 1;
  return acc;
}, {});

let questionCount = 0;
const ids = new Set();

for (const cat of CATEGORIES) {
  const where = `category "${cat.id}"`;
  if (ids.has(cat.id)) fail(where, 'duplicate id');
  ids.add(cat.id);
  if (!cat.name?.en || !cat.name?.ar) fail(where, 'missing a translated name');
  if (!cat.icon || !cat.color) fail(where, 'missing icon or colour');

  for (const [difficulty, min] of Object.entries(NEEDED)) {
    const pool = cat[difficulty];
    if (!Array.isArray(pool)) {
      fail(where, `missing the "${difficulty}" pool`);
      continue;
    }
    if (pool.length < min) fail(where, `only ${pool.length} ${difficulty} questions, a board column needs ${min}`);

    pool.forEach((q, i) => {
      const at = `${where} ${difficulty}[${i}]`;
      questionCount += 1;
      for (const lang of ['en', 'ar']) {
        if (!q[lang]?.q) fail(at, `missing the ${lang} prompt`);
        if (!Array.isArray(q[lang]?.c)) fail(at, `missing the ${lang} choices`);
      }
      if (q.en?.c && q.ar?.c && q.en.c.length !== q.ar.c.length) fail(at, 'choice counts differ between languages');
      if (q.en?.c && q.en.c.length < 2) fail(at, 'needs at least two choices');
      if (!Number.isInteger(q.a) || q.a < 0 || q.a >= (q.en?.c?.length ?? 0)) fail(at, `answer index ${q.a} is out of range`);
      if (q.en?.c && new Set(q.en.c).size !== q.en.c.length) fail(at, 'duplicate English choices');
    });
  }
}

if (CATEGORIES.length < CATEGORIES_PER_GAME) fail('content', `only ${CATEGORIES.length} categories, a game needs ${CATEGORIES_PER_GAME}`);

/* mini-games */
const bilingualList = (name, list, check) => {
  if (!Array.isArray(list) || list.length < 4) return fail(name, 'needs at least four entries');
  list.forEach((item, i) => check(item, `${name}[${i}]`));
};

bilingualList('emojiFormulas', mini.emojiFormulas, (item, at) => {
  if (!item.emoji) fail(at, 'missing the emoji line');
  if (item.en?.c?.length !== item.ar?.c?.length) fail(at, 'choice counts differ');
});

bilingualList('scrambleWords', mini.scrambleWords, (item, at) => {
  for (const lang of ['en', 'ar']) {
    if (!item[lang]?.word) fail(at, `missing the ${lang} word`);
    if (!item[lang]?.hint) fail(at, `missing the ${lang} hint`);
    if (item[lang]?.word && item[lang].word.length < 3) fail(at, `${lang} word is too short to scramble`);
  }
});

bilingualList('oddOneOut', mini.oddOneOut, (item, at) => {
  if (item.en?.items?.length !== item.ar?.items?.length) fail(at, 'item counts differ');
  if (!item.en?.reason || !item.ar?.reason) fail(at, 'missing a reason');
});

bilingualList('trueFalse', mini.trueFalse, (item, at) => {
  if (!item.en || !item.ar) fail(at, 'missing a translation');
  if (typeof item.t !== 'boolean') fail(at, 'missing the truth value');
});

bilingualList('higherLower', mini.higherLower, (item, at) => {
  if (!Number.isFinite(item.av) || !Number.isFinite(item.bv)) fail(at, 'values must be numbers');
  if (item.av === item.bv) fail(at, 'the two quantities are equal — there is no answer');
  for (const lang of ['en', 'ar']) if (!item[lang]?.a || !item[lang]?.b || !item[lang]?.unit) fail(at, `incomplete ${lang} labels`);
});

bilingualList('countdownChains', mini.countdownChains, (item, at) => {
  for (const lang of ['en', 'ar']) if (!item[lang]?.prompt || !item[lang]?.examples) fail(at, `incomplete ${lang} entry`);
});

bilingualList('rapidFire', mini.rapidFire, (item, at) => {
  if (item.en?.c?.length !== item.ar?.c?.length) fail(at, 'choice counts differ');
  if ((item.en?.c?.length ?? 0) < 2) fail(at, 'needs at least two choices');
});

if (problems.length) {
  console.error(`\n✗ ${problems.length} content problem(s):\n`);
  problems.forEach((p) => console.error(`  • ${p}`));
  process.exit(1);
}

console.log(`✓ ${CATEGORIES.length} categories, ${questionCount} questions, all bilingual and well-formed.`);
console.log(
  `✓ mini-games: ${mini.emojiFormulas.length} emoji formulas, ${mini.scrambleWords.length} scrambles, ` +
    `${mini.oddOneOut.length} odd-one-out sets, ${mini.trueFalse.length} statements, ` +
    `${mini.higherLower.length} comparisons, ${mini.countdownChains.length} chains, ${mini.rapidFire.length} rapid-fire questions.`,
);
