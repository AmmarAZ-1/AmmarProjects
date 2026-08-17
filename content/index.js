import sciences from './categories/pack-sciences.js';
import world from './categories/pack-world.js';
import culture from './categories/pack-culture.js';
import life from './categories/pack-life.js';
import modern from './categories/pack-modern.js';

/**
 * The 25 categories, in the order they appear on the category picker.
 *
 * Authoring convention: inside every question the correct choice is written
 * first. Nothing ever ships that order to a player — `buildBoard()` shuffles
 * each question's choices when a game starts and rewrites the answer index.
 */
export const CATEGORIES = [...sciences, ...world, ...culture, ...life, ...modern];

export const CATEGORY_BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]));

/** Everything a client needs to draw the category picker — no questions attached. */
export function categorySummaries() {
  return CATEGORIES.map((c) => ({
    id: c.id,
    icon: c.icon,
    color: c.color,
    name: c.name,
    counts: { easy: c.easy.length, medium: c.medium.length, hard: c.hard.length },
  }));
}

export * as minigames from './minigames.js';
