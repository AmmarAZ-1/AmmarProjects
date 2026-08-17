# ⚡ Team Trivia · تحدّي الفرق

A live, bilingual (English / العربية) team quiz game. One screen hosts the board,
everyone else joins from their phone with a four-character room code. Twenty-five
categories, three hundred questions, eleven mini-games, and a final wager round
that keeps the last-place team dangerous right to the end.

```
npm install
npm start          # http://localhost:3000
```

Open the host screen on a TV or laptop, and let players scan the QR code.

---

## How a game runs

1. **Host a game.** The host picks 6 of the 25 categories (or hits *Surprise me*),
   sets up 2–4 teams, and chooses the options.
2. **Players join.** They open `/?room=CODE` — from the QR code, the link, or by
   typing the code — enter a name, and get dropped into the smallest team. They
   can switch teams freely until the game starts.
3. **The board.** Six columns × six tiles: two at 100, two at 200, two at 400.
   Teams take turns picking, in a strict rotation, so every team gets exactly the
   same number of picks whether they are winning or losing.
4. **Tiles.** Most are ordinary questions. A handful (marked with a ✦) are
   mini-games — the board tells you a surprise is there, never which one.
5. **The final wager.** When the board empties, every team secretly bets any part
   of its score on one last hard question. Bets stay sealed until the reveal.
6. **The podium.** Confetti, medals, and a *Play again* button.

### Two ways to answer

| Mode | What it looks like |
| --- | --- |
| **On phones** (default) | Each team taps its answer on a device. The first tap from a team locks it in, and scoring is automatic. |
| **Out loud** | One screen, no phones needed. Teams shout answers, the host presses *Reveal* and then *Correct* / *Wrong*. |

The host can always drive anything, so a mixed room (some phones, some shouting)
works fine too.

---

## Scoring

| Event | Points |
| --- | --- |
| Easy / medium / hard tile | 100 / 200 / 400 |
| Steal tile, Blind Draw | 1.5 × the tile value |
| Steal after a wrong answer | half the tile value, to the next team in the rotation |
| Wager tile | your bet, added on a win and subtracted on a loss |
| Final wager | your bet, added or subtracted |

A team on zero can still bet up to 500, so nobody is mathematically out.

---

## The mini-games

| | Mini-game | How it plays |
| --- | --- | --- |
| 🎲 | **Wager** | Bet any part of your score *before* the question is shown. |
| 🥷 | **Steal Tile** | Worth 1.5×. Miss it and the next team takes it for half. |
| 🎴 | **Blind Draw** | Three face-down category cards. Commit to one blind, worth 1.5×. |
| ⏱️ | **Countdown Chain** | Name 8 things in a category before the buzzer. 40 pts each, +100 for the full chain. |
| 🧪 | **Emoji Formula** | 🧪 + 💧 → decode the concept. 200 pts. |
| 📊 | **Higher or Lower** | Is the second real-world quantity higher or lower than the first? 200 pts. |
| 🔤 | **Word Scramble** | Unscramble a term in 30 seconds. 150 pts. Tap the letter tiles or type it. |
| 🚫 | **Odd One Out** | Spot the item that does not belong. 150 pts. |
| 🪜 | **True / False Streak** | Five statements up a 50 → 75 → 100 → 150 → 200 ladder; a miss knocks you back to the bottom rung but your banked points are safe. |
| ⚡ | **Rapid Fire** | 60 seconds of quick questions, 50 pts each. |
| 💎 | **Final Wager** | Every team bets secretly on one last question. The biggest swing in the game. |

Steal also works as a global rule: turn it on and *any* wrong answer opens the
question to the next team for half value.

---

## Languages

Both languages ship side by side — every question, every choice, every
mini-game, and the whole interface. The 🌐 button in the top bar switches, and
Arabic flips the entire layout to RTL. The host's choice sets the room default;
any individual player can still read in the other language on their own device,
and Word Scramble accepts an answer typed in either.

---

## Connectivity

- **Transport.** Socket.IO over WebSocket, falling back to polling.
- **Rooms.** Four readable characters (no `0`/`O`, no `1`/`I`), created on demand
  and reclaimed after 90 idle minutes.
- **Rejoining.** A player's seat is kept in `localStorage`. Refresh the page, lock
  your phone, or lose signal, and you land straight back in your team.
- **Server authority.** The server owns the clock, the scores and the answer keys.
  A correct answer is never sent to any client before the reveal, and secret bets
  are withheld from the broadcast until every team has committed.
- **Playing over a network.** Everything is served from the one Node process, so
  players on the same Wi-Fi can use the host machine's LAN address
  (`http://192.168.x.x:3000`). For players elsewhere, expose the port with any
  tunnel and share that URL.

Set `PORT` to change the port.

---

## Project layout

```
server/
  index.js       express + socket.io wiring, QR endpoint, room lifecycle
  game.js        the Room state machine — turns, scoring, mini-games, final round
  board.js       board generation, question drawing, mini-game payloads
  rooms.js       room registry and idle sweep
  util.js        room codes, shuffling, sampling
content/
  index.js       category registry
  categories/    25 categories × 12 bilingual questions
  minigames.js   bilingual content for every mini-game
shared/
  constants.js   points, phases, mini-game metadata (imported by both sides)
client/
  index.html     single page; the same app is the host screen and the player screen
  js/            app shell, screens, i18n, effects — plain ES modules, no build step
  css/           tokens, game surfaces, animations
scripts/
  validate-content.js   npm run check
  simulate.js           end-to-end game over real sockets
```

---

## Development

```bash
npm run dev      # node --watch
npm run check    # validate every question and mini-game entry

# end-to-end: play a whole game over sockets against a running server
node scripts/simulate.js --mode devices
node scripts/simulate.js --mode host
```

`simulate.js` opens a room, joins four bot players, plays all 36 tiles including
whatever mini-games are drawn, runs the final round, and asserts the game reaches
the podium — it fails loudly on any step the bots cannot advance.

### Adding a category

Drop it into one of the packs in `content/categories/`, following the shape at the
top of the file: `easy`, `medium` and `hard` pools of at least two questions each,
with the correct choice written **first** (the server shuffles the choices and
rewrites the answer index when a game starts). Then run `npm run check`.

---

## License

MIT.
