import { CATEGORIES, CATEGORY_BY_ID, categorySummaries } from '../content/index.js';
import {
  DEFAULT_CONFIG,
  DIFFICULTY_BY_VALUE,
  FINAL_STEPS,
  MAX_TEAMS,
  MINI_GAMES,
  MIN_TEAMS,
  PHASES,
  TEAM_PRESETS,
  TILE_STEPS,
  CATEGORIES_PER_GAME,
} from '../shared/constants.js';
import { buildBoard, drawQuestion, isQuestionTile, makeMini, normalise, tilePayout } from './board.js';
import { clamp, pick, sample, shuffle, uid } from './util.js';

const STEAL_TIMER = 15;
const REVEAL_HOLD = 7000;
/** A team on zero (or in the red) can still bet this much, so nobody is out of the game. */
const WAGER_FLOOR = 500;

export class Room {
  constructor(code, { lang = 'en' } = {}) {
    this.code = code;
    this.createdAt = Date.now();
    this.touchedAt = Date.now();
    this.phase = PHASES.LOBBY;
    this.config = { ...DEFAULT_CONFIG, lang };
    this.players = new Map(); // playerId -> player
    this.teams = [];
    this.hostId = null;
    this.selectedCategories = [];
    this.board = null;
    this.turnOrder = [];
    this.turnCursor = 0;
    this.active = null;
    this.final = null;
    this.log = [];
    this.usedQuestionKeys = new Set();
    this.onChange = () => {};
    this._timer = null;

    this.addTeam();
    this.addTeam();
  }

  /* ------------------------------------------------------------------ plumbing */

  touch() {
    this.touchedAt = Date.now();
  }

  emit() {
    this.touch();
    this.onChange(this);
  }

  note(key, params = {}) {
    this.log.unshift({ id: uid().slice(0, 8), key, params, at: Date.now() });
    this.log = this.log.slice(0, 40);
  }

  clearTimer() {
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }
  }

  /** Arm the shared countdown: everyone sees `deadline`, the server enforces it. */
  arm(seconds, onExpire) {
    this.clearTimer();
    if (!seconds) return null;
    const deadline = Date.now() + seconds * 1000;
    this._timer = setTimeout(() => {
      this._timer = null;
      try {
        onExpire();
      } catch (err) {
        console.error(`[room ${this.code}] timer failed`, err);
      }
      this.emit();
    }, seconds * 1000 + 250);
    return deadline;
  }

  /* -------------------------------------------------------------- teams/players */

  addTeam() {
    if (this.teams.length >= MAX_TEAMS) return null;
    const preset = TEAM_PRESETS[this.teams.length];
    const team = {
      id: uid().slice(0, 8),
      emoji: preset.emoji,
      color: preset.color,
      name: { ...preset.name },
      custom: false,
      score: 0,
    };
    this.teams.push(team);
    return team;
  }

  removeTeam(teamId) {
    if (this.teams.length <= MIN_TEAMS) return;
    this.teams = this.teams.filter((t) => t.id !== teamId);
    for (const p of this.players.values()) if (p.teamId === teamId) p.teamId = null;
  }

  renameTeam(teamId, name) {
    const team = this.teams.find((t) => t.id === teamId);
    if (!team) return;
    const clean = String(name ?? '').slice(0, 20).trim();
    if (!clean) return;
    team.name = { en: clean, ar: clean };
    team.custom = true;
  }

  team(teamId) {
    return this.teams.find((t) => t.id === teamId) ?? null;
  }

  addPlayer({ id, name, isHost = false }) {
    const player = {
      id: id ?? uid(),
      name: String(name ?? '').slice(0, 18).trim() || 'Player',
      teamId: null,
      isHost,
      connected: true,
      joinedAt: Date.now(),
    };
    if (isHost) this.hostId = player.id;
    this.players.set(player.id, player);
    if (!isHost) this.autoAssign(player);
    return player;
  }

  /** Drop new players into the smallest team so sides stay even without fuss. */
  autoAssign(player) {
    const counts = new Map(this.teams.map((t) => [t.id, 0]));
    for (const p of this.players.values()) {
      if (p.teamId && counts.has(p.teamId)) counts.set(p.teamId, counts.get(p.teamId) + 1);
    }
    let best = null;
    for (const team of this.teams) {
      if (best === null || counts.get(team.id) < counts.get(best.id)) best = team;
    }
    player.teamId = best ? best.id : null;
  }

  setPlayerTeam(playerId, teamId) {
    const player = this.players.get(playerId);
    if (!player) return;
    if (teamId && !this.team(teamId)) return;
    player.teamId = teamId;
  }

  teamPlayers(teamId) {
    return [...this.players.values()].filter((p) => p.teamId === teamId && !p.isHost);
  }

  isOnTeam(playerId, teamId) {
    const player = this.players.get(playerId);
    return Boolean(player && player.teamId === teamId);
  }

  /** Host controls are a superset of everything, so single-screen play always works. */
  canDrive(playerId, teamId) {
    return playerId === this.hostId || this.isOnTeam(playerId, teamId);
  }

  /* -------------------------------------------------------------------- setup */

  setLang(lang) {
    this.config.lang = lang === 'ar' ? 'ar' : 'en';
  }

  setConfig(patch = {}) {
    const c = this.config;
    if (patch.answerMode === 'host' || patch.answerMode === 'devices') c.answerMode = patch.answerMode;
    if (typeof patch.stealEnabled === 'boolean') c.stealEnabled = patch.stealEnabled;
    if (typeof patch.finalRound === 'boolean') c.finalRound = patch.finalRound;
    if (Number.isFinite(patch.miniTiles)) c.miniTiles = clamp(Math.round(patch.miniTiles), 0, 12);
    if (Number.isFinite(patch.questionTimer)) c.questionTimer = clamp(Math.round(patch.questionTimer), 10, 120);
  }

  toggleCategory(categoryId) {
    if (!CATEGORY_BY_ID.has(categoryId)) return;
    const at = this.selectedCategories.indexOf(categoryId);
    if (at >= 0) this.selectedCategories.splice(at, 1);
    else if (this.selectedCategories.length < CATEGORIES_PER_GAME) this.selectedCategories.push(categoryId);
  }

  randomiseCategories() {
    this.selectedCategories = sample(CATEGORIES, CATEGORIES_PER_GAME).map((c) => c.id);
  }

  start() {
    if (this.selectedCategories.length !== CATEGORIES_PER_GAME) this.randomiseCategories();
    const staffed = this.teams.filter((t) => this.teamPlayers(t.id).length > 0);
    // In host-judged play nobody joins on a phone, so keep every configured team.
    if (this.config.answerMode === 'devices' && staffed.length >= MIN_TEAMS) {
      this.teams = staffed;
    }
    this.board = buildBoard(this.selectedCategories, { miniTiles: this.config.miniTiles });
    this.turnOrder = shuffle(this.teams.map((t) => t.id));
    this.turnCursor = 0;
    this.teams.forEach((t) => {
      t.score = 0;
    });
    this.usedQuestionKeys = new Set();
    this.active = null;
    this.final = null;
    this.log = [];
    this.phase = PHASES.BOARD;
    this.note('log.gameStart', {});
  }

  /* --------------------------------------------------------------------- board */

  get currentTeamId() {
    if (!this.turnOrder.length) return null;
    return this.turnOrder[this.turnCursor % this.turnOrder.length];
  }

  /** Strict rotation: every team gets the same number of picks, win or lose. */
  advanceTurn() {
    this.turnCursor += 1;
  }

  get remainingTiles() {
    if (!this.board) return 0;
    return this.board.columns.reduce((n, col) => n + col.tiles.filter((t) => !t.used).length, 0);
  }

  findTile(tileId) {
    if (!this.board) return null;
    for (const col of this.board.columns) {
      const tile = col.tiles.find((t) => t.id === tileId);
      if (tile) return { col, tile };
    }
    return null;
  }

  openTile(playerId, tileId) {
    if (this.phase !== PHASES.BOARD) return;
    const teamId = this.currentTeamId;
    if (!this.canDrive(playerId, teamId)) return;
    const found = this.findTile(tileId);
    if (!found || found.tile.used) return;

    const { col, tile } = found;
    const difficulty = DIFFICULTY_BY_VALUE[tile.value];
    this.phase = PHASES.TILE;
    this.active = {
      tileId: tile.id,
      type: tile.type,
      value: tile.value,
      difficulty,
      categoryId: col.categoryId,
      categoryName: col.name,
      categoryIcon: col.icon,
      color: col.color,
      teamId,
      step: null,
      wager: null,
      responses: {},
      stealTeamId: null,
      awards: [],
      deadline: null,
      question: null,
      mini: null,
      secret: null,
    };

    if (tile.type === 'wager') {
      this.active.step = TILE_STEPS.WAGER;
      this.active.question = drawQuestion(col.categoryId, difficulty, this.usedQuestionKeys);
      this.active.secret = { answer: this.active.question.answer };
      this.emit();
      return;
    }

    if (isQuestionTile(tile.type) && tile.type !== 'blinddraw') {
      this.active.question = drawQuestion(col.categoryId, difficulty, this.usedQuestionKeys);
      this.active.secret = { answer: this.active.question.answer };
      this.beginAsk();
      return;
    }

    const built = makeMini(tile.type);
    this.active.mini = built.public;
    this.active.secret = built.secret;
    this.active.miniTimer = built.timer;
    this.active.step = TILE_STEPS.BRIEF;
    this.emit();
  }

  /** Wager tiles: the bet is locked in before the question is ever shown. */
  submitWager(playerId, amount) {
    const a = this.active;
    if (!a || a.step !== TILE_STEPS.WAGER) return;
    if (!this.canDrive(playerId, a.teamId)) return;
    const team = this.team(a.teamId);
    const max = Math.max(team.score, WAGER_FLOOR);
    a.wager = clamp(Math.round(Number(amount) || 0), 0, max);
    this.beginAsk();
  }

  /** Blind Draw: the team commits to a face-down category card. */
  blindPick(playerId, cardIndex) {
    const a = this.active;
    if (!a || a.type !== 'blinddraw' || a.step !== TILE_STEPS.BRIEF) return;
    if (!this.canDrive(playerId, a.teamId)) return;
    const card = a.mini.cards[cardIndex];
    if (!card) return;
    a.mini.chosen = cardIndex;
    a.question = drawQuestion(card.id, a.difficulty, this.usedQuestionKeys);
    a.categoryName = card.name;
    a.categoryIcon = card.icon;
    a.secret = { answer: a.question.answer };
    this.beginAsk();
  }

  /** Host presses "Start" on a mini-game briefing card. */
  beginMini(playerId) {
    const a = this.active;
    if (!a || a.step !== TILE_STEPS.BRIEF || a.type === 'blinddraw') return;
    if (!this.canDrive(playerId, a.teamId)) return;
    this.beginAsk();
  }

  beginAsk() {
    const a = this.active;
    a.step = TILE_STEPS.ASK;
    a.responses = {};
    const seconds = a.question ? this.config.questionTimer : a.miniTimer ?? 30;
    a.deadline = this.arm(seconds, () => this.timeUp());
    this.emit();
  }

  timeUp() {
    const a = this.active;
    if (!a) return;
    if (a.step === TILE_STEPS.WAGER) {
      a.wager = 0;
      this.beginAsk();
      return;
    }
    if (a.step === TILE_STEPS.BRIEF) {
      if (a.type === 'blinddraw') this.blindPick(this.hostId, 0);
      else this.beginAsk();
      return;
    }
    if (a.step !== TILE_STEPS.ASK && a.step !== TILE_STEPS.STEAL) return;

    if (['tfstreak', 'rapidfire', 'countdown'].includes(a.type)) {
      this.resolveMini();
      return;
    }
    this.judge(false, a.step === TILE_STEPS.STEAL ? a.stealTeamId : a.teamId);
  }

  /* ------------------------------------------------------------------ answering */

  /**
   * A player taps an answer. The first response from the answering team locks
   * it in — teammates then see the choice rather than being able to override it.
   */
  submitAnswer(playerId, value) {
    const a = this.active;
    if (!a) return;
    const answeringTeam = a.step === TILE_STEPS.STEAL ? a.stealTeamId : a.teamId;
    if (a.step !== TILE_STEPS.ASK && a.step !== TILE_STEPS.STEAL) return;

    const driving = this.canDrive(playerId, answeringTeam);
    if (!driving) return;

    switch (a.type) {
      case 'tfstreak':
        return this.answerStreak(value);
      case 'rapidfire':
        return this.answerRapid(value);
      case 'countdown':
        return this.countdownTick(value);
      case 'scramble':
        return this.answerScramble(playerId, value);
      case 'higherlower':
        return this.answerHigherLower(playerId, value);
      default:
        break;
    }

    if (a.responses.locked) return;
    const player = this.players.get(playerId);
    a.responses = { locked: true, choice: Number(value), by: player?.name ?? 'Host', teamId: answeringTeam };

    if (this.config.answerMode === 'devices') {
      this.judge(Number(value) === a.secret.answer, answeringTeam);
    } else {
      this.emit();
    }
  }

  answerScramble(playerId, value) {
    const a = this.active;
    if (a.responses.locked) return;
    // Either language is accepted — a player reading in Arabic can answer in Arabic.
    const guess = normalise(value);
    const correct = guess === normalise(a.secret.word.en) || guess === normalise(a.secret.word.ar);
    a.responses = { locked: true, text: String(value ?? '').slice(0, 40), teamId: a.teamId };
    this.judge(correct, a.teamId);
  }

  answerHigherLower(playerId, value) {
    const a = this.active;
    if (a.responses.locked) return;
    a.responses = { locked: true, guess: value, teamId: a.teamId };
    this.judge(value === a.secret.answer, a.teamId);
  }

  answerStreak(value) {
    const a = this.active;
    const m = a.mini;
    const item = a.secret.items[m.index];
    if (!item) return;
    const correct = Boolean(value) === item.t;
    m.lastCorrect = correct;
    m.lastAnswer = item.t;
    if (correct) {
      m.banked += m.ladder[Math.min(m.rung ?? 0, m.ladder.length - 1)];
      m.rung = Math.min((m.rung ?? 0) + 1, m.ladder.length - 1);
    } else {
      m.rung = 0; // the ladder resets, but banked points are safe
    }
    m.index += 1;
    if (m.index >= a.secret.items.length) {
      this.resolveMini();
      return;
    }
    m.statement = { en: a.secret.items[m.index].en, ar: a.secret.items[m.index].ar };
    a.deadline = this.arm(MINI_GAMES.tfstreak.timer, () => this.timeUp());
    this.emit();
  }

  answerRapid(value) {
    const a = this.active;
    const m = a.mini;
    const item = a.secret.items[m.index];
    if (!item) return;
    if (Number(value) === item.answer) m.hits += 1;
    m.lastCorrect = Number(value) === item.answer;
    m.index += 1;
    if (m.index >= a.secret.items.length) {
      this.resolveMini();
      return;
    }
    const next = a.secret.items[m.index];
    m.question = { prompt: next.prompt, choices: next.choices };
    this.emit();
  }

  countdownTick(delta) {
    const a = this.active;
    const m = a.mini;
    m.counted = clamp(m.counted + (Number(delta) > 0 ? 1 : -1), 0, m.target);
    this.emit();
  }

  /**
   * "Out loud" mode: the host reads the question off the shared screen and has
   * no other way of knowing the answer, so they reveal it to the room first and
   * then mark each team. Peeking does not end the tile.
   */
  hostPeek(playerId) {
    if (playerId !== this.hostId) return;
    const a = this.active;
    if (!a || (a.step !== TILE_STEPS.ASK && a.step !== TILE_STEPS.STEAL)) return;
    a.peeked = true;
    this.emit();
  }

  /** Host verdict in host-judged mode, and the manual override everywhere else. */
  hostJudge(playerId, correct) {
    if (playerId !== this.hostId) return;
    const a = this.active;
    if (!a || (a.step !== TILE_STEPS.ASK && a.step !== TILE_STEPS.STEAL)) return;
    if (['tfstreak', 'rapidfire', 'countdown'].includes(a.type)) {
      this.resolveMini();
      return;
    }
    this.judge(Boolean(correct), a.step === TILE_STEPS.STEAL ? a.stealTeamId : a.teamId);
  }

  /* ----------------------------------------------------------------- resolution */

  payout(type, value) {
    const meta = MINI_GAMES[type];
    if (meta && typeof meta.reward === 'number') return meta.reward;
    return tilePayout(type, value);
  }

  judge(correct, teamId) {
    const a = this.active;
    if (!a) return;
    this.clearTimer();
    const team = this.team(teamId);
    const stealing = a.step === TILE_STEPS.STEAL;

    if (correct) {
      let amount;
      if (a.type === 'wager') amount = a.wager;
      else amount = this.payout(a.type, a.value);
      if (stealing) amount = Math.round(amount / 2);
      team.score += amount;
      a.awards.push({ teamId, amount });
      this.note(stealing ? 'log.steal' : 'log.correct', { team: team.name, amount });
      this.reveal(teamId);
      return;
    }

    // Wrong. A wager tile costs the team its bet, win or lose.
    if (a.type === 'wager' && !stealing) {
      team.score -= a.wager;
      a.awards.push({ teamId, amount: -a.wager });
      this.note('log.wagerLost', { team: team.name, amount: a.wager });
    } else {
      this.note('log.wrong', { team: team.name });
    }

    const stealAllowed = (this.config.stealEnabled || a.type === 'steal') && !stealing && a.question;
    if (stealAllowed) {
      const next = this.nextTeamAfter(teamId);
      if (next && next !== teamId) {
        a.step = TILE_STEPS.STEAL;
        a.stealTeamId = next;
        a.responses = {};
        a.deadline = this.arm(STEAL_TIMER, () => this.timeUp());
        this.note('log.stealOpen', { team: this.team(next).name });
        this.emit();
        return;
      }
    }
    this.reveal(teamId);
  }

  nextTeamAfter(teamId) {
    const i = this.turnOrder.indexOf(teamId);
    if (i < 0) return null;
    return this.turnOrder[(i + 1) % this.turnOrder.length];
  }

  /** Mini-games with their own scoring (streak, rapid fire, chain) settle here. */
  resolveMini() {
    const a = this.active;
    if (!a) return;
    this.clearTimer();
    const team = this.team(a.teamId);
    let amount = 0;
    if (a.type === 'tfstreak') amount = a.mini.banked;
    if (a.type === 'rapidfire') amount = a.mini.hits * a.mini.perQuestion;
    if (a.type === 'countdown') {
      amount = a.mini.counted * a.mini.perItem;
      if (a.mini.counted >= a.mini.target) amount += 100; // full-chain bonus
    }
    team.score += amount;
    a.awards.push({ teamId: a.teamId, amount });
    this.note(amount > 0 ? 'log.miniWin' : 'log.miniZero', { team: team.name, amount });
    this.reveal(a.teamId);
  }

  reveal(lastTeamId) {
    const a = this.active;
    a.step = TILE_STEPS.REVEAL;
    a.lastTeamId = lastTeamId;
    a.revealed = { ...a.secret };
    const found = this.findTile(a.tileId);
    if (found) {
      found.tile.used = true;
      const winner = a.awards.find((x) => x.amount > 0);
      found.tile.wonBy = winner ? winner.teamId : null;
    }
    a.deadline = this.arm(REVEAL_HOLD / 1000, () => this.nextTurn(this.hostId));
    this.emit();
  }

  nextTurn(playerId) {
    if (playerId !== this.hostId && !this.canDrive(playerId, this.active?.teamId)) return;
    this.clearTimer();
    this.active = null;
    this.advanceTurn();
    if (this.remainingTiles === 0) {
      if (this.config.finalRound) this.startFinal();
      else this.finish();
      return;
    }
    this.phase = PHASES.BOARD;
    this.emit();
  }

  /* --------------------------------------------------------------- final round */

  startFinal() {
    const categoryId = pick(this.selectedCategories);
    const cat = CATEGORY_BY_ID.get(categoryId);
    const question = drawQuestion(categoryId, 'hard', this.usedQuestionKeys);
    this.phase = PHASES.FINAL;
    this.final = {
      step: FINAL_STEPS.CATEGORY,
      categoryId,
      categoryName: cat.name,
      categoryIcon: cat.icon,
      color: cat.color,
      question: null,
      wagers: {},
      answers: {},
      results: [],
      deadline: null,
    };
    this._finalSecret = { question, answer: question.answer };
    this.note('log.finalStart', { category: cat.name });
    this.emit();
  }

  finalBegin(playerId) {
    if (playerId !== this.hostId) return;
    const f = this.final;
    if (!f || f.step !== FINAL_STEPS.CATEGORY) return;
    f.step = FINAL_STEPS.WAGER;
    f.deadline = this.arm(45, () => this.finalAsk(this.hostId, true));
    this.emit();
  }

  finalWager(playerId, teamId, amount) {
    const f = this.final;
    if (!f || f.step !== FINAL_STEPS.WAGER) return;
    if (!this.canDrive(playerId, teamId)) return;
    const team = this.team(teamId);
    if (!team) return;
    const max = Math.max(team.score, WAGER_FLOOR);
    f.wagers[teamId] = clamp(Math.round(Number(amount) || 0), 0, max);
    if (this.teams.every((t) => f.wagers[t.id] !== undefined)) this.finalAsk(this.hostId, true);
    else this.emit();
  }

  finalAsk(playerId, force = false) {
    if (!force && playerId !== this.hostId) return;
    const f = this.final;
    if (!f || f.step !== FINAL_STEPS.WAGER) return;
    this.teams.forEach((t) => {
      if (f.wagers[t.id] === undefined) f.wagers[t.id] = 0;
    });
    f.step = FINAL_STEPS.ASK;
    f.question = {
      prompt: this._finalSecret.question.prompt,
      choices: this._finalSecret.question.choices,
    };
    f.deadline = this.arm(this.config.questionTimer + 15, () => this.finalReveal(this.hostId, true));
    this.emit();
  }

  finalAnswer(playerId, teamId, choice) {
    const f = this.final;
    if (!f || f.step !== FINAL_STEPS.ASK) return;
    if (!this.canDrive(playerId, teamId)) return;
    if (f.answers[teamId] !== undefined) return;
    f.answers[teamId] = Number(choice);
    if (this.teams.every((t) => f.answers[t.id] !== undefined)) this.finalReveal(this.hostId, true);
    else this.emit();
  }

  finalReveal(playerId, force = false) {
    if (!force && playerId !== this.hostId) return;
    const f = this.final;
    if (!f || f.step !== FINAL_STEPS.ASK) return;
    this.clearTimer();
    const answer = this._finalSecret.answer;
    f.step = FINAL_STEPS.REVEAL;
    f.answer = answer;
    f.results = this.teams.map((team) => {
      const wager = f.wagers[team.id] ?? 0;
      const given = f.answers[team.id];
      const correct = given === answer;
      const delta = correct ? wager : -wager;
      team.score += delta;
      return { teamId: team.id, wager, given: given ?? null, correct, delta };
    });
    this.note('log.finalDone', {});
    this.emit();
  }

  finish(playerId) {
    if (playerId && playerId !== this.hostId) return;
    this.clearTimer();
    this.phase = PHASES.PODIUM;
    this.emit();
  }

  playAgain(playerId) {
    if (playerId !== this.hostId) return;
    this.clearTimer();
    this.phase = PHASES.SETUP;
    this.board = null;
    this.active = null;
    this.final = null;
    this.teams.forEach((t) => {
      t.score = 0;
    });
    this.emit();
  }

  toSetup(playerId) {
    if (playerId !== this.hostId) return;
    this.phase = PHASES.SETUP;
    this.emit();
  }

  /* ------------------------------------------------------------ serialisation */

  standings() {
    return [...this.teams].sort((a, b) => b.score - a.score);
  }

  /**
   * Hide the answering team's actual choice until the reveal — the host screen
   * is usually a shared TV, and the other teams are looking straight at it.
   */
  publicResponses(a) {
    const r = a.responses ?? {};
    if (!r.locked || a.step === TILE_STEPS.REVEAL) return r;
    return { locked: true, by: r.by, teamId: r.teamId };
  }

  publicFinal() {
    const f = this.final;
    if (!f) return null;
    const open = f.step === FINAL_STEPS.REVEAL;
    return {
      ...f,
      // Bets and answers stay sealed until the big reveal.
      wagers: open ? f.wagers : undefined,
      answers: open ? f.answers : undefined,
      lockedWagers: Object.keys(f.wagers),
      lockedAnswers: Object.keys(f.answers),
    };
  }

  publicActive() {
    const a = this.active;
    if (!a) return null;
    const out = {
      tileId: a.tileId,
      type: a.type,
      value: a.value,
      difficulty: a.difficulty,
      categoryName: a.categoryName,
      categoryIcon: a.categoryIcon,
      color: a.color,
      teamId: a.teamId,
      step: a.step,
      wager: a.wager,
      responses: this.publicResponses(a),
      stealTeamId: a.stealTeamId,
      awards: a.awards,
      deadline: a.deadline,
      mini: a.mini,
      payout: this.payout(a.type, a.value),
    };
    if (a.question) {
      out.question = { prompt: a.question.prompt, choices: a.question.choices };
    }
    if (a.step === TILE_STEPS.REVEAL) out.revealed = a.revealed;
    else if (a.peeked) {
      out.peeked = true;
      out.revealed = a.secret;
    }
    return out;
  }

  toJSON() {
    return {
      code: this.code,
      phase: this.phase,
      config: this.config,
      hostId: this.hostId,
      teams: this.teams.map((t) => ({
        ...t,
        players: this.teamPlayers(t.id).map((p) => ({ id: p.id, name: p.name, connected: p.connected })),
      })),
      players: [...this.players.values()].map((p) => ({
        id: p.id,
        name: p.name,
        teamId: p.teamId,
        isHost: p.isHost,
        connected: p.connected,
      })),
      categories: this.phase === PHASES.LOBBY || this.phase === PHASES.SETUP ? categorySummaries() : undefined,
      selectedCategories: this.selectedCategories,
      board: this.board
        ? {
            columns: this.board.columns.map((col) => ({
              categoryId: col.categoryId,
              icon: col.icon,
              color: col.color,
              name: col.name,
              tiles: col.tiles.map((t) => ({
                id: t.id,
                value: t.value,
                used: t.used,
                wonBy: t.wonBy,
                // The kind of surprise stays hidden until the tile is opened.
                special: t.type !== 'question',
                type: t.used ? t.type : undefined,
              })),
            })),
          }
        : null,
      turn: { teamId: this.currentTeamId, cursor: this.turnCursor, order: this.turnOrder },
      remaining: this.remainingTiles,
      active: this.publicActive(),
      final: this.publicFinal(),
      log: this.log,
      standings: this.standings().map((t) => t.id),
      serverTime: Date.now(),
    };
  }
}
