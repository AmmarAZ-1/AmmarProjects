import { h, shade } from '../ui.js';
import { loc, num, t } from '../i18n.js';
import { scoreboard } from '../components.js';
import { act } from '../net.js';
import { sfx } from '../fx.js';
import { MINI_GAMES } from '/shared/constants.js';

function tileFace(tile, ctx) {
  if (tile.used) {
    const meta = tile.type && tile.type !== 'question' ? MINI_GAMES[tile.type] : null;
    return h('span', { class: 'tile__done' }, meta ? meta.icon : '✓');
  }
  return h(
    'span',
    { class: 'tile__value' },
    num(tile.value),
    tile.special ? h('span', { class: 'tile__spark', title: t('board.special') }, '✦') : null,
  );
}

export function renderBoard(state, ctx) {
  const turnTeam = state.teams.find((x) => x.id === state.turn.teamId);
  const mine = ctx.myTeamId && ctx.myTeamId === state.turn.teamId;
  const canPick = ctx.isHost || mine;

  const banner = h(
    'div',
    {
      class: ['turnbar', mine && 'is-mine'],
      style: turnTeam ? { '--team': turnTeam.color, '--team-dark': shade(turnTeam.color, -0.5) } : {},
    },
    h('span', { class: 'turnbar__emoji' }, turnTeam?.emoji ?? '🎯'),
    h('span', { class: 'turnbar__text' }, mine ? t('board.yourTurn') : t('board.turn', { team: turnTeam?.name ?? '' })),
    h('span', { class: 'turnbar__count' }, t('board.remaining', { n: state.remaining })),
  );

  const grid = h(
    'div',
    { class: 'board' },
    ...state.board.columns.map((col, ci) =>
      h(
        'div',
        { class: 'column', style: { '--team': col.color, '--team-dark': shade(col.color, -0.55), '--ci': ci } },
        h(
          'div',
          { class: 'column__head' },
          h('span', { class: 'column__icon' }, col.icon),
          h('span', { class: 'column__name' }, loc(col.name)),
        ),
        ...col.tiles.map((tile, ti) =>
          h(
            'button',
            {
              class: ['tile', tile.used && 'is-used', tile.special && !tile.used && 'is-special', canPick && !tile.used && 'is-open'],
              style: { '--ti': ti, '--i': ci * 6 + ti },
              disabled: tile.used || !canPick,
              onclick: () => {
                if (tile.used || !canPick) return;
                sfx.open();
                act('tile:open', { tileId: tile.id });
              },
            },
            tileFace(tile, ctx),
          ),
        ),
      ),
    ),
  );

  const log = h(
    'aside',
    { class: 'playlog' },
    h('h3', {}, t('board.log')),
    h(
      'ul',
      {},
      ...(state.log ?? []).slice(0, 8).map((entry) => h('li', { key: entry.id }, t(entry.key, entry.params))),
    ),
  );

  return h(
    'div',
    { class: 'screen screen--board' },
    scoreboard(state, { turnTeamId: state.turn.teamId, myTeamId: ctx.myTeamId }),
    banner,
    h('div', { class: 'board__wrap' }, grid, log),
  );
}
