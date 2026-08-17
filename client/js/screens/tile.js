import { h, shade, clampNum } from '../ui.js';
import { loc, num, t } from '../i18n.js';
import { button, choices, scoreboard, timer } from '../components.js';
import { act } from '../net.js';
import { sfx } from '../fx.js';
import { MINI_GAMES, TILE_STEPS, STREAK_LADDER } from '/shared/constants.js';

/** Local echo of what this device tapped, so a player sees their own pick instantly. */
let localPick = { tileId: null, value: null };

export function noteLocalPick(tileId, value) {
  localPick = { tileId, value };
}

export function clearLocalPick() {
  localPick = { tileId: null, value: null };
}

const isMiniOnly = (type) => !['question', 'wager', 'steal', 'blinddraw'].includes(type);

function header(state, a, ctx) {
  const team = state.teams.find((x) => x.id === a.teamId);
  const stealing = a.step === TILE_STEPS.STEAL;
  const activeTeam = stealing ? state.teams.find((x) => x.id === a.stealTeamId) : team;
  const meta = MINI_GAMES[a.type];
  return h(
    'div',
    { class: 'qhead' },
    h(
      'div',
      { class: 'qhead__cat' },
      h('span', { class: 'qhead__icon' }, meta ? meta.icon : a.categoryIcon),
      h(
        'span',
        {},
        h('span', { class: 'qhead__name' }, isMiniOnly(a.type) ? t(`mini.${a.type}.name`) : loc(a.categoryName)),
        h('span', { class: 'qhead__value' }, a.type === 'wager' && a.wager !== null ? t('tile.for', { n: num(a.wager) }) : t('tile.for', { n: num(a.payout) })),
      ),
    ),
    activeTeam
      ? h(
          'div',
          { class: 'qhead__team', style: { '--team': activeTeam.color, '--team-dark': shade(activeTeam.color, -0.5) } },
          h('span', {}, activeTeam.emoji),
          h('span', {}, loc(activeTeam.name)),
        )
      : null,
    timer(a.deadline, a.type === 'question' ? state.config.questionTimer : meta?.timer),
  );
}

/* ------------------------------------------------------------------ wager step */

function wagerStep(state, a, ctx) {
  const team = state.teams.find((x) => x.id === a.teamId);
  const max = Math.max(team.score, 500);
  const canBet = ctx.isHost || ctx.myTeamId === a.teamId;

  const input = h('input', {
    class: 'input input--wager',
    type: 'number',
    min: 0,
    max,
    step: 50,
    value: Math.min(200, max),
    dataset: { sticky: 'wager' },
  });

  return h(
    'div',
    { class: 'qbody qbody--wager' },
    h('div', { class: 'wager__icon' }, '🎲'),
    h('h2', {}, t('tile.wagerTitle')),
    h('p', { class: 'lead' }, t('tile.wagerHint')),
    canBet
      ? h(
          'div',
          { class: 'wager__form' },
          h('div', { class: 'wager__max' }, t('tile.wagerMax', { n: num(max) })),
          input,
          h(
            'div',
            { class: 'wager__quick' },
            ...[100, 200, 400].filter((v) => v <= max).map((v) => button(num(v), () => { input.value = v; }, { kind: 'ghost', small: true })),
            button(t('tile.allIn'), () => { input.value = max; }, { kind: 'danger', small: true }),
          ),
          button(t('tile.lockBet', { n: '' }).trim(), () => act('wager:submit', { amount: clampNum(input.value, 0, max) }), { wide: true, icon: '🔒' }),
        )
      : h('p', { class: 'waiting' }, t('tile.waitingTeam', { team: team.name })),
  );
}

/* ------------------------------------------------------------- mini-game briefs */

function briefStep(state, a, ctx) {
  const meta = MINI_GAMES[a.type];
  const canGo = ctx.isHost || ctx.myTeamId === a.teamId;

  if (a.type === 'blinddraw') {
    return h(
      'div',
      { class: 'qbody qbody--brief' },
      h('div', { class: 'brief__icon' }, meta.icon),
      h('h2', {}, t('mini.blinddraw.name')),
      h('p', { class: 'lead' }, t('mini.blinddraw.rules')),
      h(
        'div',
        { class: 'blindcards' },
        ...a.mini.cards.map((card, i) =>
          h(
            'button',
            {
              class: 'blindcard',
              style: { '--i': i },
              disabled: !canGo,
              onclick: () => {
                sfx.open();
                act('blind:pick', { index: i });
              },
            },
            h('span', { class: 'blindcard__back' }, '?'),
          ),
        ),
      ),
      h('p', { class: 'note' }, canGo ? t('mini.blinddraw.pick') : t('tile.waitingTeam', { team: state.teams.find((x) => x.id === a.teamId).name })),
    );
  }

  return h(
    'div',
    { class: 'qbody qbody--brief' },
    h('div', { class: 'brief__icon' }, meta.icon),
    h('h2', {}, t(`mini.${a.type}.name`)),
    h('p', { class: 'lead' }, t(`mini.${a.type}.rules`)),
    canGo ? button(t('mini.begin'), () => act('mini:begin'), { wide: true, icon: '▶' }) : h('p', { class: 'waiting' }, t('common.waiting')),
  );
}

/* ----------------------------------------------------------------- asking step */

function answeringTeamId(a) {
  return a.step === TILE_STEPS.STEAL ? a.stealTeamId : a.teamId;
}

function canAnswer(a, ctx) {
  const teamId = answeringTeamId(a);
  return ctx.isHost || ctx.myTeamId === teamId;
}

function questionBlock(state, a, ctx) {
  const reveal = a.step === TILE_STEPS.REVEAL;
  const list = a.question.choices[ctx.lang] ?? a.question.choices.en;
  const mySelection = localPick.tileId === a.tileId ? localPick.value : null;
  const selected = reveal ? a.responses?.choice ?? mySelection : mySelection;
  const allowed = canAnswer(a, ctx) && !reveal && !a.responses?.locked;
  const showKey = reveal || a.peeked;

  return h(
    'div',
    { class: 'qbody' },
    a.step === TILE_STEPS.STEAL ? stealBanner(state, a) : null,
    h('h2', { class: 'question' }, loc(a.question.prompt)),
    choices(list, {
      onPick: (i) => {
        noteLocalPick(a.tileId, i);
        act('answer:submit', { value: i });
      },
      disabled: !allowed,
      selected,
      correct: showKey ? a.revealed?.answer : null,
      showResult: showKey,
    }),
    !reveal && a.responses?.locked ? h('p', { class: 'note' }, t('tile.locked', { name: a.responses.by ?? '' })) : null,
    !reveal && !canAnswer(a, ctx) ? h('p', { class: 'note' }, t('tile.notYourTurn')) : null,
  );
}

function stealBanner(state, a) {
  const team = state.teams.find((x) => x.id === a.stealTeamId);
  return h(
    'div',
    { class: 'stealbar', style: { '--team': team.color, '--team-dark': shade(team.color, -0.5) } },
    h('span', { class: 'stealbar__icon' }, '🥷'),
    h('span', {}, h('strong', {}, t('tile.stealTitle')), ' ', t('tile.stealSub', { team: team.name, n: num(Math.round(a.payout / 2)) })),
  );
}

function miniBlock(state, a, ctx) {
  const reveal = a.step === TILE_STEPS.REVEAL;
  // `peeked` is the host revealing the key to the room in "out loud" mode.
  const showKey = reveal || a.peeked;
  const allowed = canAnswer(a, ctx) && !showKey;
  const m = a.mini ?? {};

  if (a.type === 'emoji') {
    const list = m.choices[ctx.lang] ?? m.choices.en;
    const mySelection = localPick.tileId === a.tileId ? localPick.value : null;
    return h(
      'div',
      { class: 'qbody' },
      h('div', { class: 'emoji-formula' }, m.emoji),
      choices(list, {
        onPick: (i) => {
          noteLocalPick(a.tileId, i);
          act('answer:submit', { value: i });
        },
        disabled: !allowed || a.responses?.locked,
        selected: showKey ? a.responses?.choice ?? mySelection : mySelection,
        correct: showKey ? a.revealed?.answer : null,
        showResult: showKey,
      }),
    );
  }

  if (a.type === 'oddoneout') {
    const list = m.choices[ctx.lang] ?? m.choices.en;
    const mySelection = localPick.tileId === a.tileId ? localPick.value : null;
    return h(
      'div',
      { class: 'qbody' },
      h('h2', { class: 'question' }, t('mini.oddoneout.rules')),
      choices(list, {
        onPick: (i) => {
          noteLocalPick(a.tileId, i);
          act('answer:submit', { value: i });
        },
        disabled: !allowed || a.responses?.locked,
        selected: showKey ? a.responses?.choice ?? mySelection : mySelection,
        correct: showKey ? a.revealed?.answer : null,
        showResult: showKey,
      }),
      showKey && a.revealed?.reason ? h('p', { class: 'lead' }, loc(a.revealed.reason)) : null,
    );
  }

  if (a.type === 'scramble') {
    const letters = m.letters[ctx.lang] ?? m.letters.en;
    const input = h('input', {
      class: 'input input--scramble',
      type: 'text',
      autocomplete: 'off',
      spellcheck: false,
      placeholder: t('mini.scramble.placeholder'),
      dataset: { sticky: 'scramble' },
      disabled: !allowed,
    });
    return h(
      'div',
      { class: 'qbody' },
      h('div', { class: 'lettertiles' }, ...letters.map((ch, i) => h(
        'button',
        {
          class: 'lettertile',
          style: { '--i': i },
          disabled: !allowed,
          onclick: () => {
            sfx.tap();
            const el = document.querySelector('[data-sticky="scramble"]');
            if (el) el.value += ch;
          },
        },
        ch,
      ))),
      h('p', { class: 'lead' }, `${t('mini.scramble.hint')}: ${loc(m.hint)}`),
      showKey
        ? h('div', { class: 'reveal-word' }, loc(a.revealed?.word))
        : h(
            'div',
            { class: 'scramble__form' },
            input,
            button('⌫', () => {
              const el = document.querySelector('[data-sticky="scramble"]');
              if (el) el.value = el.value.slice(0, -1);
            }, { kind: 'ghost', disabled: !allowed }),
            button(t('mini.scramble.submit'), () => act('answer:submit', { value: input.value }), { disabled: !allowed }),
          ),
    );
  }

  if (a.type === 'higherlower') {
    return h(
      'div',
      { class: 'qbody qbody--hl' },
      h(
        'div',
        { class: 'hl' },
        h('div', { class: 'hl__card' }, h('div', { class: 'hl__label' }, loc(m.shown)), h('div', { class: 'hl__value' }, num(m.shownValue)), h('div', { class: 'hl__unit' }, loc(m.unit))),
        h('div', { class: 'hl__vs' }, 'vs'),
        h(
          'div',
          { class: 'hl__card hl__card--hidden' },
          h('div', { class: 'hl__label' }, loc(m.hidden)),
          h('div', { class: 'hl__value' }, showKey ? num(a.revealed?.hiddenValue) : '?'),
          h('div', { class: 'hl__unit' }, loc(m.unit)),
        ),
      ),
      showKey
        ? h('p', { class: 'lead' }, t(`mini.higherlower.${a.revealed?.answer}`))
        : h(
            'div',
            { class: 'hl__buttons' },
            button(`▲ ${t('mini.higherlower.higher')}`, () => act('answer:submit', { value: 'higher' }), { disabled: !allowed || a.responses?.locked, wide: true }),
            button(`▼ ${t('mini.higherlower.lower')}`, () => act('answer:submit', { value: 'lower' }), { disabled: !allowed || a.responses?.locked, kind: 'secondary', wide: true }),
          ),
    );
  }

  if (a.type === 'tfstreak') {
    const rung = m.rung ?? 0;
    return h(
      'div',
      { class: 'qbody' },
      h(
        'div',
        { class: 'ladder' },
        ...STREAK_LADDER.map((v, i) => h('span', { class: ['ladder__rung', i === rung && !reveal && 'is-now', i < rung && 'is-done'] }, num(v))),
      ),
      h('div', { class: 'streak__meta' }, h('span', {}, t('mini.tfstreak.banked', { n: num(m.banked ?? 0) })), h('span', {}, `${(m.index ?? 0) + (reveal ? 0 : 1)} / ${m.total}`)),
      reveal
        ? h('h2', { class: 'question' }, t('mini.tfstreak.banked', { n: num(m.banked ?? 0) }))
        : h(
            'div',
            {},
            h('h2', { class: 'question' }, loc(m.statement)),
            h(
              'div',
              { class: 'tf__buttons' },
              button(`✓ ${t('mini.tfstreak.true')}`, () => act('answer:submit', { value: true }), { disabled: !allowed, wide: true }),
              button(`✕ ${t('mini.tfstreak.false')}`, () => act('answer:submit', { value: false }), { disabled: !allowed, kind: 'secondary', wide: true }),
            ),
            m.lastCorrect !== undefined ? h('p', { class: ['note', m.lastCorrect ? 'is-good' : 'is-bad'] }, m.lastCorrect ? t('tile.correct') : t('tile.wrong')) : null,
          ),
    );
  }

  if (a.type === 'rapidfire') {
    const q = m.question;
    const list = q?.choices?.[ctx.lang] ?? q?.choices?.en ?? [];
    return h(
      'div',
      { class: 'qbody' },
      h('div', { class: 'rapid__meta' }, h('span', { class: 'rapid__hits' }, t('mini.rapidfire.hits', { n: num(m.hits ?? 0) })), h('span', {}, `${(m.index ?? 0) + 1} / ${m.total}`)),
      reveal
        ? h('h2', { class: 'question' }, t('mini.rapidfire.hits', { n: num(m.hits ?? 0) }))
        : h(
            'div',
            {},
            h('h2', { class: 'question question--rapid', key: m.index }, loc(q.prompt)),
            choices(list, { onPick: (i) => act('answer:submit', { value: i }), disabled: !allowed }),
          ),
    );
  }

  if (a.type === 'countdown') {
    return h(
      'div',
      { class: 'qbody qbody--chain' },
      h('h2', { class: 'question' }, loc(m.prompt)),
      h(
        'div',
        { class: 'chain' },
        ...Array.from({ length: m.target }, (_, i) => h('span', { class: ['chain__dot', i < m.counted && 'is-lit'], style: { '--i': i } }, i + 1)),
      ),
      h('div', { class: 'chain__count' }, t('mini.countdown.counted', { n: num(m.counted), t: num(m.target) })),
      reveal
        ? h('p', { class: 'lead' }, `${t('mini.countdown.examples')}: ${loc(a.revealed?.examples)}`)
        : h(
            'div',
            { class: 'chain__buttons' },
            button(`＋ ${t('mini.countdown.add')}`, () => act('answer:submit', { value: 1 }), { disabled: !allowed, wide: true }),
            button(t('mini.countdown.undo'), () => act('answer:submit', { value: -1 }), { disabled: !allowed, kind: 'ghost' }),
            ctx.isHost ? button(t('mini.countdown.done'), () => act('host:judge', { correct: true }), { kind: 'secondary' }) : null,
          ),
    );
  }

  return h('div', { class: 'qbody' }, h('p', {}, a.type));
}

/* ---------------------------------------------------------------- reveal step */

function revealFooter(state, a, ctx) {
  const awards = a.awards ?? [];
  return h(
    'div',
    { class: 'qfoot' },
    h(
      'div',
      { class: 'awards' },
      ...awards.map((award) => {
        const team = state.teams.find((x) => x.id === award.teamId);
        if (!team) return null;
        return h(
          'div',
          { class: ['award', award.amount >= 0 ? 'is-plus' : 'is-minus'], style: { '--team': team.color } },
          h('span', {}, team.emoji, ' ', loc(team.name)),
          h('strong', {}, `${award.amount >= 0 ? '+' : '−'}${num(Math.abs(award.amount))}`),
        );
      }),
      awards.length === 0 ? h('div', { class: 'award is-minus' }, t('tile.wrong')) : null,
    ),
    ctx.isHost ? button(t('tile.next'), () => act('turn:next'), { icon: '➡', wide: true }) : null,
  );
}

function hostControls(state, a, ctx) {
  if (!ctx.isHost) return null;
  if (state.config.answerMode !== 'host') return null;
  if (a.step !== TILE_STEPS.ASK && a.step !== TILE_STEPS.STEAL) return null;
  if (['tfstreak', 'rapidfire', 'countdown'].includes(a.type)) return null;
  // The host reads off the shared screen, so they reveal the answer to the room
  // before marking it — no peeking at a key nobody else can see.
  if (!a.peeked) {
    return h('div', { class: 'hostbar' }, button(t('tile.reveal'), () => act('host:peek'), { kind: 'ghost', icon: '👁' }));
  }
  return h(
    'div',
    { class: 'hostbar' },
    button(`✓ ${t('tile.markCorrect')}`, () => act('host:judge', { correct: true }), { kind: 'success' }),
    button(`✕ ${t('tile.markWrong')}`, () => act('host:judge', { correct: false }), { kind: 'danger' }),
  );
}

export function renderTile(state, ctx) {
  const a = state.active;
  if (!a) return h('div', {});
  const reveal = a.step === TILE_STEPS.REVEAL;

  let body;
  if (a.step === TILE_STEPS.WAGER) body = wagerStep(state, a, ctx);
  else if (a.step === TILE_STEPS.BRIEF) body = briefStep(state, a, ctx);
  else if (a.question) body = questionBlock(state, a, ctx);
  else body = miniBlock(state, a, ctx);

  return h(
    'div',
    { class: 'screen screen--tile' },
    scoreboard(state, { turnTeamId: a.teamId, myTeamId: ctx.myTeamId }),
    h(
      'div',
      { class: ['qcard', reveal && 'is-revealed', `qcard--${a.type}`], style: { '--team': a.color ?? '#6366f1', '--team-dark': shade(a.color ?? '#6366f1', -0.55) } },
      header(state, a, ctx),
      body,
      hostControls(state, a, ctx),
      reveal ? revealFooter(state, a, ctx) : null,
    ),
  );
}
