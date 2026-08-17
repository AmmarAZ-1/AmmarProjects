import { h, shade } from '../ui.js';
import { loc, num, t } from '../i18n.js';
import { button } from '../components.js';
import { act } from '../net.js';

const PLACES = ['🥇', '🥈', '🥉', '🏅'];

export function renderPodium(state, ctx) {
  const ranked = [...state.teams].sort((a, b) => b.score - a.score);
  const top = ranked[0];
  const tie = ranked.length > 1 && ranked[1].score === top.score;
  const order = [1, 0, 2, 3].filter((i) => i < ranked.length); // 2nd, 1st, 3rd on the steps

  return h(
    'div',
    { class: 'screen screen--podium' },
    h('h1', { class: 'podium__title' }, tie ? t('podium.tie') : `${t('podium.title')}: ${top.emoji} ${loc(top.name)}`),
    h(
      'div',
      { class: 'podium' },
      ...order.map((idx) => {
        const team = ranked[idx];
        return h(
          'div',
          {
            class: ['step', `step--${idx}`],
            style: { '--team': team.color, '--team-dark': shade(team.color, -0.5), '--i': idx },
          },
          h('div', { class: 'step__medal' }, PLACES[idx]),
          h('div', { class: 'step__emoji' }, team.emoji),
          h('div', { class: 'step__name' }, loc(team.name)),
          h('div', { class: 'step__score' }, num(team.score)),
          h('div', { class: 'step__block' }),
        );
      }),
    ),
    h('p', { class: 'lead' }, t('podium.thanks')),
    ctx.isHost
      ? h(
          'div',
          { class: 'podium__actions' },
          button(t('podium.again'), () => act('game:again'), { icon: '🔁' }),
          button(t('podium.newGame'), () => act('game:setup'), { kind: 'ghost' }),
        )
      : null,
  );
}
