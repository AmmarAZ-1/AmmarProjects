import { h } from '../ui.js';
import { t, getLang } from '../i18n.js';
import { button } from '../components.js';
import { hostGame, joinGame, saveSeat } from '../net.js';
import { confetti, sfx } from '../fx.js';

const local = { mode: null, error: null, busy: false };

export function resetHome() {
  local.mode = null;
  local.error = null;
  local.busy = false;
}

export function renderHome(ctx) {
  const prefill = new URLSearchParams(location.search).get('room') || '';
  if (prefill && local.mode === null) local.mode = 'join';

  const nameInput = h('input', {
    class: 'input',
    type: 'text',
    maxlength: 18,
    placeholder: t('home.name'),
    dataset: { sticky: 'home-name' },
    value: localStorage.getItem('tt.name') || '',
  });

  const codeInput = h('input', {
    class: 'input input--code',
    type: 'text',
    maxlength: 4,
    autocapitalize: 'characters',
    spellcheck: false,
    placeholder: t('home.code'),
    dataset: { sticky: 'home-code' },
    value: prefill.toUpperCase(),
    oninput: (e) => {
      e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    },
  });

  const fail = (msg) => {
    local.error = msg;
    local.busy = false;
    sfx.wrong();
    ctx.rerender();
  };

  async function doHost() {
    const name = nameInput.value.trim() || t('common.host');
    localStorage.setItem('tt.name', name);
    local.busy = true;
    ctx.rerender();
    const res = await hostGame({ name, lang: getLang() });
    if (!res?.ok) return fail(t('home.error.not_found'));
    saveSeat({ code: res.code, playerId: res.playerId });
    confetti({ count: 60, origin: 0.4 });
    sfx.open();
  }

  async function doJoin() {
    const name = nameInput.value.trim();
    const code = codeInput.value.trim().toUpperCase();
    if (!name) return fail(t('home.error.name'));
    if (code.length < 4) return fail(t('home.error.not_found'));
    localStorage.setItem('tt.name', name);
    local.busy = true;
    ctx.rerender();
    const res = await joinGame({ code, name });
    if (res?.error) return fail(t(`home.error.${res.error}`));
    saveSeat({ code: res.code, playerId: res.playerId });
    sfx.open();
  }

  const chooser = h(
    'div',
    { class: 'home__choices' },
    h(
      'button',
      { class: 'bigcard bigcard--host', onclick: () => { sfx.tap(); local.mode = 'host'; local.error = null; ctx.rerender(); } },
      h('div', { class: 'bigcard__icon' }, '📺'),
      h('div', { class: 'bigcard__title' }, t('home.create')),
      h('div', { class: 'bigcard__sub' }, t('home.createSub')),
    ),
    h(
      'button',
      { class: 'bigcard bigcard--join', onclick: () => { sfx.tap(); local.mode = 'join'; local.error = null; ctx.rerender(); } },
      h('div', { class: 'bigcard__icon' }, '📱'),
      h('div', { class: 'bigcard__title' }, t('home.join')),
      h('div', { class: 'bigcard__sub' }, t('home.joinSub')),
    ),
  );

  const form = h(
    'div',
    { class: 'home__form' },
    local.mode === 'join' ? codeInput : null,
    nameInput,
    local.error ? h('p', { class: 'error' }, local.error) : null,
    button(local.busy ? t('common.connecting') : local.mode === 'host' ? t('home.create') : t('home.enter'), local.mode === 'host' ? doHost : doJoin, {
      wide: true,
      disabled: local.busy,
    }),
    button(t('common.back'), () => {
      local.mode = null;
      local.error = null;
      ctx.rerender();
    }, { kind: 'ghost', wide: true }),
  );

  return h(
    'div',
    { class: 'screen screen--home' },
    h(
      'header',
      { class: 'hero' },
      h('div', { class: 'hero__badge' }, '⚡'),
      h('h1', { class: 'hero__title' }, t('app.title')),
      h('p', { class: 'hero__tagline' }, t('app.tagline')),
    ),
    local.mode === null ? chooser : form,
    h(
      'ul',
      { class: 'home__features' },
      h('li', {}, '🧠 ', t('home.feature1')),
      h('li', {}, '🎲 ', t('home.feature2')),
      h('li', {}, '🌍 ', t('home.feature3')),
    ),
  );
}
