import { h, shade } from '../ui.js';
import { loc, t } from '../i18n.js';
import { button, panel, pill } from '../components.js';
import { act } from '../net.js';
import { sfx } from '../fx.js';

function joinUrl(code) {
  return `${location.origin}/?room=${code}`;
}

function joinPanel(state) {
  const url = joinUrl(state.code);
  return panel(
    t('setup.join'),
    h(
      'div',
      { class: 'join' },
      h(
        'div',
        { class: 'join__left' },
        h('div', { class: 'join__label' }, t('setup.joinCode')),
        h('div', { class: 'join__code' }, ...state.code.split('').map((ch, i) => h('span', { style: { '--i': i } }, ch))),
        h('div', { class: 'join__label' }, t('setup.joinLink')),
        h(
          'button',
          {
            class: 'join__link',
            onclick: async () => {
              sfx.tap();
              try {
                await navigator.clipboard.writeText(url);
              } catch {
                /* clipboard is blocked on some browsers — the text is on screen anyway */
              }
              const el = document.querySelector('.join__link');
              if (el) {
                el.classList.add('is-copied');
                setTimeout(() => el.classList.remove('is-copied'), 1400);
              }
            },
          },
          h('span', { class: 'join__url' }, url.replace(/^https?:\/\//, '')),
          h('span', { class: 'join__copy' }, t('common.copy')),
          h('span', { class: 'join__copied' }, t('common.copied')),
        ),
        h('p', { class: 'note' }, t('setup.joinHint')),
      ),
      h('img', { class: 'join__qr', alt: 'QR', src: `/api/qr?text=${encodeURIComponent(url)}` }),
    ),
  );
}

function teamsPanel(state, ctx) {
  return panel(
    t('setup.teams'),
    h(
      'div',
      { class: 'teamgrid' },
      ...state.teams.map((team) =>
        h(
          'div',
          {
            class: ['teamcard', ctx.myTeamId === team.id && 'is-mine'],
            style: { '--team': team.color, '--team-dark': shade(team.color, -0.5) },
            onclick: () => {
              if (ctx.isHost) return;
              sfx.tap();
              act('team:choose', { teamId: team.id });
            },
          },
          h('div', { class: 'teamcard__emoji' }, team.emoji),
          h('input', {
            class: 'teamcard__name',
            value: loc(team.name),
            maxlength: 20,
            dataset: { sticky: `team-${team.id}`, keep: 'false' },
            onchange: (e) => act('team:rename', { teamId: team.id, name: e.target.value }),
            onclick: (e) => e.stopPropagation(),
          }),
          h(
            'div',
            { class: 'teamcard__players' },
            team.players.length
              ? team.players.map((p) => h('span', { class: ['tag', !p.connected && 'is-off'] }, p.name))
              : h('span', { class: 'tag tag--empty' }, t('setup.noPlayers')),
          ),
          ctx.isHost && state.teams.length > 2
            ? h(
                'button',
                {
                  class: 'teamcard__remove',
                  title: t('setup.removeTeam'),
                  onclick: (e) => {
                    e.stopPropagation();
                    sfx.tap();
                    act('team:remove', { teamId: team.id });
                  },
                },
                '✕',
              )
            : null,
          ctx.myTeamId === team.id ? h('div', { class: 'teamcard__badge' }, t('setup.yourTeam')) : null,
        ),
      ),
      ctx.isHost && state.teams.length < 4
        ? h('button', { class: 'teamcard teamcard--add', onclick: () => { sfx.tap(); act('team:add'); } }, h('span', {}, '＋'), h('span', {}, t('setup.addTeam')))
        : null,
    ),
    h('p', { class: 'note' }, ctx.isHost ? t('setup.renameHint') : t('setup.switchTeam')),
  );
}

function categoriesPanel(state, ctx) {
  const chosen = state.selectedCategories ?? [];
  return panel(
    h(
      'div',
      { class: 'panel__head' },
      h('span', {}, t('setup.categories')),
      h(
        'div',
        { class: 'panel__actions' },
        pill(t('setup.chosen', { n: chosen.length }), chosen.length === 6 ? 'good' : ''),
        ctx.isHost ? button(t('setup.random'), () => act('category:random'), { kind: 'ghost', small: true, icon: '🎲' }) : null,
      ),
    ),
    h(
      'div',
      { class: 'catgrid' },
      ...(state.categories ?? []).map((cat, i) => {
        const on = chosen.includes(cat.id);
        return h(
          'button',
          {
            class: ['cat', on && 'is-on'],
            style: { '--team': cat.color, '--team-dark': shade(cat.color, -0.55), '--i': i },
            disabled: !ctx.isHost,
            onclick: () => {
              sfx.tap();
              act('category:toggle', { categoryId: cat.id });
            },
          },
          h('span', { class: 'cat__icon' }, cat.icon),
          h('span', { class: 'cat__name' }, loc(cat.name)),
          h('span', { class: 'cat__check' }, on ? String(chosen.indexOf(cat.id) + 1) : ''),
        );
      }),
    ),
  );
}

function toggleRow(label, sub, value, onToggle, enabled) {
  return h(
    'label',
    { class: ['optrow', !enabled && 'is-locked'] },
    h('span', {}, h('span', { class: 'optrow__label' }, label), sub ? h('span', { class: 'optrow__sub' }, sub) : null),
    h(
      'button',
      {
        class: ['switch', value && 'is-on'],
        disabled: !enabled,
        onclick: () => {
          sfx.tap();
          onToggle(!value);
        },
      },
      h('span', { class: 'switch__dot' }),
    ),
  );
}

function optionsPanel(state, ctx) {
  const c = state.config;
  const host = ctx.isHost;
  return panel(
    t('setup.options'),
    h(
      'div',
      { class: 'optrow optrow--modes' },
      h('span', { class: 'optrow__label' }, t('setup.answerMode')),
      h(
        'div',
        { class: 'modes' },
        ...[
          ['devices', '📱', t('setup.modeDevices'), t('setup.modeDevicesSub')],
          ['host', '🎤', t('setup.modeHost'), t('setup.modeHostSub')],
        ].map(([mode, icon, label, sub]) =>
          h(
            'button',
            {
              class: ['mode', c.answerMode === mode && 'is-on'],
              disabled: !host,
              onclick: () => {
                sfx.tap();
                act('config:set', { answerMode: mode });
              },
            },
            h('span', { class: 'mode__icon' }, icon),
            h('span', { class: 'mode__title' }, label),
            h('span', { class: 'mode__sub' }, sub),
          ),
        ),
      ),
    ),
    toggleRow(t('setup.steal'), t('setup.stealSub'), c.stealEnabled, (v) => act('config:set', { stealEnabled: v }), host),
    toggleRow(t('setup.finalRound'), t('setup.finalRoundSub'), c.finalRound, (v) => act('config:set', { finalRound: v }), host),
    h(
      'label',
      { class: ['optrow', !host && 'is-locked'] },
      h('span', { class: 'optrow__label' }, t('setup.miniTiles')),
      h(
        'div',
        { class: 'stepper' },
        h('button', { disabled: !host, onclick: () => act('config:set', { miniTiles: c.miniTiles - 1 }) }, '−'),
        h('span', {}, c.miniTiles),
        h('button', { disabled: !host, onclick: () => act('config:set', { miniTiles: c.miniTiles + 1 }) }, '+'),
      ),
    ),
    h(
      'label',
      { class: ['optrow', !host && 'is-locked'] },
      h('span', { class: 'optrow__label' }, t('setup.timer')),
      h(
        'div',
        { class: 'stepper' },
        h('button', { disabled: !host, onclick: () => act('config:set', { questionTimer: c.questionTimer - 5 }) }, '−'),
        h('span', {}, c.questionTimer),
        h('button', { disabled: !host, onclick: () => act('config:set', { questionTimer: c.questionTimer + 5 }) }, '+'),
      ),
    ),
  );
}

export function renderSetup(state, ctx) {
  const ready = (state.selectedCategories?.length ?? 0) === 6;
  return h(
    'div',
    { class: 'screen screen--setup' },
    h(
      'div',
      { class: 'setup__grid' },
      h('div', { class: 'setup__main' }, categoriesPanel(state, ctx), teamsPanel(state, ctx), ctx.isHost ? optionsPanel(state, ctx) : null),
      h(
        'aside',
        { class: 'setup__side' },
        joinPanel(state),
        ctx.isHost
          ? h(
              'div',
              { class: 'setup__cta' },
              button(t('setup.start'), () => act('game:start'), { wide: true, disabled: !ready, icon: '🚀' }),
              !ready ? h('p', { class: 'note' }, t('setup.chosen', { n: state.selectedCategories?.length ?? 0 })) : null,
            )
          : h('div', { class: 'setup__cta' }, h('p', { class: 'waiting' }, t('setup.waitingHost'))),
      ),
    ),
  );
}
