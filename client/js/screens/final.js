import { h, shade, clampNum } from '../ui.js';
import { loc, num, t } from '../i18n.js';
import { button, choices, scoreboard, timer } from '../components.js';
import { act } from '../net.js';
import { FINAL_STEPS } from '/shared/constants.js';

let localFinalPick = null;

export function clearFinalPick() {
  localFinalPick = null;
}

function categoryStep(state, f, ctx) {
  return h(
    'div',
    { class: 'final__reveal-cat' },
    h('p', { class: 'lead' }, t('final.category')),
    h('div', { class: 'final__cat', style: { '--team': f.color, '--team-dark': shade(f.color, -0.5) } }, h('span', {}, f.categoryIcon), h('span', {}, loc(f.categoryName))),
    ctx.isHost ? button(t('final.begin'), () => act('final:begin'), { wide: true, icon: '💰' }) : h('p', { class: 'waiting' }, t('common.waiting')),
  );
}

function wagerStep(state, f, ctx) {
  const locked = new Set(f.lockedWagers ?? []);
  const myTeam = state.teams.find((x) => x.id === ctx.myTeamId);
  const controllable = ctx.isHost ? state.teams : myTeam ? [myTeam] : [];

  return h(
    'div',
    { class: 'final__wagers' },
    h('h2', {}, t('final.wagerTitle')),
    h('p', { class: 'lead' }, t('final.wagerHint')),
    h('div', { class: 'final__progress' }, t('final.lockedCount', { n: locked.size, t: state.teams.length })),
    h(
      'div',
      { class: 'final__grid' },
      ...controllable.map((team) => {
        const max = Math.max(team.score, 500);
        const done = locked.has(team.id);
        const input = h('input', {
          class: 'input input--wager',
          type: 'number',
          min: 0,
          max,
          step: 50,
          value: Math.min(Math.max(Math.round(max / 2 / 50) * 50, 0), max),
          disabled: done,
          dataset: { sticky: `final-wager-${team.id}` },
        });
        return h(
          'div',
          { class: ['final__betcard', done && 'is-locked'], style: { '--team': team.color, '--team-dark': shade(team.color, -0.5) } },
          h('div', { class: 'final__betteam' }, h('span', {}, team.emoji), h('span', {}, loc(team.name)), h('span', { class: 'final__betscore' }, num(team.score))),
          done
            ? h('div', { class: 'final__sealed' }, '🔒 ', t('final.locked'))
            : h(
                'div',
                { class: 'final__betform' },
                input,
                button(t('final.locked'), () => act('final:wager', { teamId: team.id, amount: clampNum(input.value, 0, max) }), { small: true }),
              ),
        );
      }),
    ),
    h(
      'div',
      { class: 'final__waitlist' },
      ...state.teams.map((team) => h('span', { class: ['tag', locked.has(team.id) && 'is-ready'] }, team.emoji, ' ', loc(team.name), locked.has(team.id) ? ' 🔒' : ' …')),
    ),
    ctx.isHost ? button(t('final.showQuestion'), () => act('final:ask'), { kind: 'ghost', wide: true }) : null,
  );
}

const KEYS = ['A', 'B', 'C', 'D', 'E'];

/** "Out loud" mode: the host enters each team's answer on the shared screen. */
function hostAnswerGrid(state, f, list) {
  const locked = new Set(f.lockedAnswers ?? []);
  return h(
    'div',
    { class: 'final__grid' },
    ...state.teams.map((team) =>
      h(
        'div',
        { class: ['final__betcard', locked.has(team.id) && 'is-locked'], style: { '--team': team.color, '--team-dark': shade(team.color, -0.5) } },
        h('div', { class: 'final__betteam' }, h('span', {}, team.emoji), h('span', {}, loc(team.name))),
        locked.has(team.id)
          ? h('div', { class: 'final__sealed' }, '🔒 ', t('final.locked'))
          : h(
              'div',
              { class: 'final__keys' },
              ...list.map((_, i) =>
                h('button', { class: 'final__key', onclick: () => act('final:answer', { teamId: team.id, choice: i }) }, KEYS[i]),
              ),
            ),
      ),
    ),
  );
}

function askStep(state, f, ctx) {
  const locked = new Set(f.lockedAnswers ?? []);
  const list = f.question.choices[ctx.lang] ?? f.question.choices.en;
  const myTeam = state.teams.find((x) => x.id === ctx.myTeamId);
  const target = myTeam && !locked.has(myTeam.id) ? myTeam : null;
  const hostEnters = ctx.isHost && (state.config.answerMode === 'host' || !myTeam);

  return h(
    'div',
    { class: 'final__ask' },
    h('h2', { class: 'question' }, loc(f.question.prompt)),
    target
      ? choices(list, {
          onPick: (i) => {
            localFinalPick = i;
            act('final:answer', { teamId: target.id, choice: i });
          },
          selected: localFinalPick,
        })
      : h(
          'div',
          {},
          choices(list, { disabled: true, selected: localFinalPick }),
          h('p', { class: 'note' }, myTeam ? t('final.locked') : t('final.answerNow')),
        ),
    hostEnters ? hostAnswerGrid(state, f, list) : null,
    h(
      'div',
      { class: 'final__waitlist' },
      ...state.teams.map((team) => h('span', { class: ['tag', locked.has(team.id) && 'is-ready'] }, team.emoji, ' ', loc(team.name), locked.has(team.id) ? ' ✅' : ' …')),
    ),
    ctx.isHost ? button(t('final.reveal'), () => act('final:reveal'), { kind: 'danger', wide: true, icon: '🎭' }) : null,
  );
}

function revealStep(state, f, ctx) {
  const list = f.question.choices[ctx.lang] ?? f.question.choices.en;
  return h(
    'div',
    { class: 'final__results' },
    h('h2', { class: 'question' }, loc(f.question.prompt)),
    h('p', { class: 'answerline' }, t('tile.answerWas'), ' ', h('strong', {}, list[f.answer])),
    h(
      'div',
      { class: 'final__resultgrid' },
      ...(f.results ?? []).map((res, i) => {
        const team = state.teams.find((x) => x.id === res.teamId);
        if (!team) return null;
        return h(
          'div',
          { class: ['resultcard', res.correct ? 'is-right' : 'is-wrong'], style: { '--team': team.color, '--team-dark': shade(team.color, -0.5), '--i': i } },
          h('div', { class: 'resultcard__team' }, team.emoji, ' ', loc(team.name)),
          h('div', { class: 'resultcard__answer' }, res.given === null ? '—' : list[res.given]),
          h('div', { class: 'resultcard__delta' }, `${res.delta >= 0 ? '+' : '−'}${num(Math.abs(res.delta))}`),
          h('div', { class: 'resultcard__score' }, num(team.score)),
        );
      }),
    ),
    ctx.isHost ? button(t('final.toPodium'), () => act('game:finish'), { wide: true, icon: '🏆' }) : null,
  );
}

export function renderFinal(state, ctx) {
  const f = state.final;
  let body;
  if (f.step === FINAL_STEPS.CATEGORY) body = categoryStep(state, f, ctx);
  else if (f.step === FINAL_STEPS.WAGER) body = wagerStep(state, f, ctx);
  else if (f.step === FINAL_STEPS.ASK) body = askStep(state, f, ctx);
  else body = revealStep(state, f, ctx);

  return h(
    'div',
    { class: 'screen screen--final' },
    scoreboard(state, { myTeamId: ctx.myTeamId }),
    h(
      'div',
      { class: 'finalcard' },
      h(
        'div',
        { class: 'finalcard__head' },
        h('h1', {}, '💎 ', t('final.title')),
        h('p', {}, t('final.sub')),
        timer(f.deadline, 45),
      ),
      body,
    ),
  );
}
