import { h, render } from './ui.js';
import { setLang, getLang, t } from './i18n.js';
import { act, joinGame, savedSeat, saveSeat, socket, react } from './net.js';
import { confetti, floatEmoji, flash, isMuted, sfx, shake, toggleMute } from './fx.js';
import { PHASES, TILE_STEPS } from '/shared/constants.js';

import { renderHome, resetHome } from './screens/home.js';
import { renderSetup } from './screens/setup.js';
import { renderBoard } from './screens/board.js';
import { renderTile, clearLocalPick } from './screens/tile.js';
import { renderFinal, clearFinalPick } from './screens/final.js';
import { renderPodium } from './screens/podium.js';

const app = document.getElementById('app');
const topbar = document.getElementById('topbar');

let state = null;
let me = null;
let connected = false;
/** A player may read in a different language from the room's shared setting. */
let langOverride = localStorage.getItem('tt.lang') || null;

const ctx = {
  get state() {
    return state;
  },
  get me() {
    return me;
  },
  get isHost() {
    return Boolean(state && me && state.hostId === me);
  },
  get myTeamId() {
    const player = state?.players?.find((p) => p.id === me);
    return player?.teamId ?? null;
  },
  get lang() {
    return getLang();
  },
  rerender: () => draw(),
};

/* --------------------------------------------------------------- language */

function applyLang() {
  setLang(langOverride || state?.config?.lang || 'en');
}

function switchLang() {
  const next = getLang() === 'en' ? 'ar' : 'en';
  langOverride = next;
  localStorage.setItem('tt.lang', next);
  if (ctx.isHost) act('lang:set', { lang: next });
  applyLang();
  draw();
}

/* ------------------------------------------------------------------ topbar */

function drawTopbar() {
  const showRoom = Boolean(state);
  render(
    topbar,
    h(
      'div',
      { class: 'topbar__inner' },
      h(
        'button',
        {
          class: 'brand',
          onclick: () => {
            if (!state) return;
            sfx.tap();
          },
        },
        h('span', { class: 'brand__mark' }, '⚡'),
        h('span', { class: 'brand__text' }, t('app.title')),
      ),
      showRoom ? h('span', { class: 'roomcode' }, state.code) : null,
      h(
        'div',
        { class: 'topbar__right' },
        !connected ? h('span', { class: 'status status--off' }, t('common.offline')) : null,
        h('button', { class: 'iconbtn', title: 'sound', onclick: (e) => { toggleMute(); e.currentTarget.textContent = isMuted() ? '🔇' : '🔊'; } }, isMuted() ? '🔇' : '🔊'),
        h('button', { class: 'langbtn', onclick: switchLang }, getLang() === 'en' ? 'العربية' : 'English'),
        state
          ? h('button', {
              class: 'iconbtn',
              title: 'leave',
              onclick: () => {
                saveSeat(null);
                state = null;
                me = null;
                resetHome();
                history.replaceState({}, '', '/');
                draw();
              },
            }, '⎋')
          : null,
      ),
    ),
  );
}

/* ---------------------------------------------------------------- reactions */

function reactionBar() {
  if (!state || state.phase === PHASES.LOBBY || state.phase === PHASES.SETUP) return null;
  return h(
    'div',
    { class: 'reactions' },
    ...['🔥', '😂', '😱', '👏', '🤯'].map((emoji) =>
      h('button', { class: 'reaction', onclick: () => react(emoji) }, emoji),
    ),
  );
}

/* -------------------------------------------------------------------- draw */

function screenFor() {
  if (!state) return renderHome(ctx);
  switch (state.phase) {
    case PHASES.SETUP:
    case PHASES.LOBBY:
      return renderSetup(state, ctx);
    case PHASES.BOARD:
      return renderBoard(state, ctx);
    case PHASES.TILE:
      return renderTile(state, ctx);
    case PHASES.FINAL:
      return renderFinal(state, ctx);
    case PHASES.PODIUM:
      return renderPodium(state, ctx);
    default:
      return renderHome(ctx);
  }
}

function draw() {
  applyLang();
  drawTopbar();
  render(app, screenFor(), reactionBar());
}

/* ------------------------------------------------------- transition effects */

let prev = { phase: null, tileId: null, step: null, awards: 0, finalStep: null };

function reactToState(next) {
  const a = next.active;
  const tileId = a?.tileId ?? null;
  const step = a?.step ?? null;

  if (tileId !== prev.tileId) {
    clearLocalPick();
    if (tileId) sfx.open();
  }

  if (a && step === TILE_STEPS.REVEAL && prev.step !== TILE_STEPS.REVEAL) {
    const gained = (a.awards ?? []).reduce((s, x) => s + x.amount, 0);
    if (gained > 0) {
      sfx.correct();
      flash('good');
      confetti({ count: Math.min(180, 40 + gained / 4), origin: 0.4 });
    } else {
      sfx.wrong();
      flash('bad');
      shake();
    }
  }

  if (a && step === TILE_STEPS.STEAL && prev.step !== TILE_STEPS.STEAL) sfx.steal();

  if (next.phase === PHASES.FINAL && prev.phase !== PHASES.FINAL) {
    clearFinalPick();
    sfx.buzz();
  }
  if (next.final?.step !== prev.finalStep && next.final?.step === 'reveal') {
    sfx.win();
    confetti({ count: 200, spread: 1.4, origin: 0.3 });
  }

  if (next.phase === PHASES.PODIUM && prev.phase !== PHASES.PODIUM) {
    sfx.win();
    confetti({ count: 260, spread: 1.6, origin: 0.25 });
    setTimeout(() => confetti({ count: 180, spread: 1.2, origin: 0.3 }), 700);
  }

  prev = { phase: next.phase, tileId, step, awards: a?.awards?.length ?? 0, finalStep: next.final?.step ?? null };
}

/* --------------------------------------------------------------- clock loop */

function tickTimers() {
  document.querySelectorAll('.timer[data-deadline]').forEach((el) => {
    const deadline = Number(el.dataset.deadline);
    const total = Number(el.dataset.total) || 30;
    const left = Math.max(0, deadline - Date.now()) / 1000;
    const label = el.querySelector('.timer__label');
    const fill = el.querySelector('.timer__fill');
    if (label) label.textContent = Math.ceil(left);
    if (fill) {
      const c = 2 * Math.PI * 19;
      fill.style.strokeDasharray = String(c);
      fill.style.strokeDashoffset = String(c * (1 - Math.min(1, left / total)));
    }
    el.classList.toggle('is-urgent', left <= 5 && left > 0);
  });
  requestAnimationFrame(tickTimers);
}
requestAnimationFrame(tickTimers);

/** A single beep per second over the last five, so the room feels the pressure. */
let lastBeep = -1;
setInterval(() => {
  const el = document.querySelector('.timer.is-urgent');
  if (!el) {
    lastBeep = -1;
    return;
  }
  const left = Math.ceil(Math.max(0, Number(el.dataset.deadline) - Date.now()) / 1000);
  if (left !== lastBeep && left > 0) {
    lastBeep = left;
    sfx.tick();
  }
}, 200);

/* ------------------------------------------------------------------ sockets */

socket.on('connect', () => {
  connected = true;
  const seat = savedSeat();
  if (seat && !state) {
    joinGame({ code: seat.code, playerId: seat.playerId, name: localStorage.getItem('tt.name') }).then((res) => {
      if (res?.error) saveSeat(null);
    });
  }
  drawTopbar();
});

socket.on('disconnect', () => {
  connected = false;
  drawTopbar();
});

socket.on('seated', (seat) => {
  me = seat.playerId;
  saveSeat({ code: seat.code, playerId: seat.playerId });
  if (new URLSearchParams(location.search).get('room')) history.replaceState({}, '', '/');
});

socket.on('state', (next) => {
  const first = !state;
  state = next;
  if (first && !langOverride) langOverride = null;
  reactToState(next);
  draw();
});

socket.on('reaction', ({ emoji }) => floatEmoji(emoji));

/* ------------------------------------------------------------------- keyboard */

window.addEventListener('keydown', (e) => {
  if (!state || e.target.matches('input, textarea')) return;
  const a = state.active;
  if (!a) return;
  const keys = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 };
  const idx = keys[e.key.toLowerCase()];
  if (idx === undefined) return;
  const buttons = document.querySelectorAll('.choice:not(.is-disabled)');
  buttons[idx]?.click();
});

applyLang();
draw();
