import { h, shade } from './ui.js';
import { loc, num, t } from './i18n.js';
import { sfx } from './fx.js';

export function button(label, onClick, { kind = 'primary', disabled = false, wide = false, icon = null, small = false } = {}) {
  return h(
    'button',
    {
      class: ['btn', `btn--${kind}`, wide && 'btn--wide', small && 'btn--small'],
      disabled,
      onclick: (e) => {
        if (disabled) return;
        sfx.tap();
        onClick?.(e);
      },
    },
    icon && h('span', { class: 'btn__icon' }, icon),
    h('span', {}, label),
  );
}

/** The always-on scoreboard. Scores animate by re-keying the element on change. */
export function scoreboard(state, { turnTeamId = null, myTeamId = null } = {}) {
  return h(
    'div',
    { class: 'scores' },
    ...state.teams.map((team) =>
      h(
        'div',
        {
          class: ['score', team.id === turnTeamId && 'is-turn', team.id === myTeamId && 'is-mine'],
          style: { '--team': team.color, '--team-dark': shade(team.color, -0.5) },
        },
        h('div', { class: 'score__emoji' }, team.emoji),
        h(
          'div',
          { class: 'score__body' },
          h('div', { class: 'score__name' }, loc(team.name), team.id === myTeamId ? h('span', { class: 'score__you' }, t('common.you')) : null),
          h('div', { class: 'score__value', key: team.score }, num(team.score)),
        ),
        team.id === turnTeamId ? h('div', { class: 'score__turn' }, '▶') : null,
      ),
    ),
  );
}

/** A ring that empties as the clock runs down; app.js ticks it every frame. */
export function timer(deadline, seconds) {
  if (!deadline) return null;
  return h(
    'div',
    { class: 'timer', dataset: { deadline: String(deadline), total: String(seconds || 30) } },
    h(
      'svg',
      { viewBox: '0 0 44 44', class: 'timer__ring' },
      h('circle', { class: 'timer__track', cx: 22, cy: 22, r: 19 }),
      h('circle', { class: 'timer__fill', cx: 22, cy: 22, r: 19 }),
    ),
    h('span', { class: 'timer__label' }, '–'),
  );
}

export function panel(title, ...children) {
  return h('section', { class: 'panel' }, title ? h('h2', { class: 'panel__title' }, title) : null, ...children);
}

export function pill(text, kind = '') {
  return h('span', { class: ['pill', kind && `pill--${kind}`] }, text);
}

/** Multiple-choice grid — used by questions, emoji formulas, odd one out and rapid fire. */
export function choices(list, { onPick, disabled = false, selected = null, correct = null, showResult = false } = {}) {
  const marks = ['A', 'B', 'C', 'D', 'E'];
  return h(
    'div',
    { class: ['choices', list.length > 3 && 'choices--grid'] },
    ...list.map((label, i) =>
      h(
        'button',
        {
          class: [
            'choice',
            disabled && 'is-disabled',
            selected === i && 'is-selected',
            showResult && correct === i && 'is-correct',
            showResult && selected === i && correct !== i && 'is-wrong',
          ],
          disabled,
          style: { '--i': i },
          onclick: () => {
            if (disabled) return;
            sfx.tap();
            onPick?.(i);
          },
        },
        h('span', { class: 'choice__key' }, marks[i]),
        h('span', { class: 'choice__label' }, label),
      ),
    ),
  );
}

