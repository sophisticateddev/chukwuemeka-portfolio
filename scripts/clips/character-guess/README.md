# Character Guess clips

Scripts that record the Character Guess case study clips. They play the real game on this machine with
made-up players, so nothing touches live data, real players or analytics, and any clip can be recorded
again after a redesign. The scripts refuse to run against anything that isn't local, and block
every outside request except web fonts (the cookie banner is replaced with an empty script).

Only record features that are on in production. Check https://characterguess.com/api/settings/public first
and match it. On 30 Nov 2026, custom quizzes, multiple-choice rooms and the language switcher were off,
and tournaments weren't in production.

## Set up (from outside the game's checkout)

1. Export the production commit: `git archive <commit> | tar -x -C <folder>`, then `pnpm install --frozen-lockfile` there.
   The first clips used `da1053b`.
2. Start a throwaway database, then run `DATABASE_URL=postgres://postgres:demo@127.0.0.1:55440/cg_demo pnpm migrate`
   in that folder. Migrations add the game's content and settings.
   `docker run -d --name cg-demo-recording -e POSTGRES_PASSWORD=demo -e POSTGRES_DB=cg_demo -p 127.0.0.1:55440:5432 postgres:18`
3. Start the backend: `pnpm --filter bible-guess-backend dev:ci` with that `DATABASE_URL`, random `JWT_SECRET` and
   `JWT_REFRESH_SECRET`, `PORT=8799`, `NODE_ENV=test` and `FRONTEND_URL=http://localhost:8090`. Leave email,
   payment and analytics keys unset.
4. Build with `VITE_API_URL=http://localhost:8799 VITE_GAME_URL=http://localhost:8090 npx vite build`, then
   serve it with `npx vite preview --port 8090 --strictPort`.

## Record

Needs ffmpeg and `npx playwright install chromium`. From the portfolio folder:

    CG_DIR=<folder> CG_OUT=<output folder> CG_DATABASE_URL=postgres://postgres:demo@127.0.0.1:55440/cg_demo \
      node scripts/clips/character-guess/daily.mjs

Frames come straight from the browser at 2x. Real-time capture can't keep up with fast movement, so the page runs
5 times slower while recording (change it with `CG_SLOW`), and the video is sped back up to normal 60fps. Allow about
2 to 3 minutes per clip. Use `wait()` instead of `page.waitForTimeout()`, and give times in finished-video milliseconds.

Only the page slows down, not the server, so anything the server times (such as multiplayer rounds) needs its own plan.
Each script prints how many times a second the picture really changes while moving. It should be above 50.
Watch every clip before using it, checking for real names, errors,
loading screens and features that aren't live. Phone clips stay under 1 MB.

**Pace:** never change the speed of the game's own animations. Hold each screen long enough to read: about 3 seconds for a
new question, 2 for feedback and 4 for a result. If a clip feels rushed or runs past about 20 seconds, show fewer actions.

When you're finished: `docker rm -f cg-demo-recording`, stop both servers, and delete the exported folder.

## Shot list

| Script | Shows | Notes |
|---|---|---|
| `daily.mjs` | Daily Challenge: open, one answer, the next card, then the last answer and result | Uses the challenge from 36 days before the day you record, so check the questions when re-recording. The streak goes from 4 to 5 on purpose: on 30 Nov 2026, the day-7 message promised coins that weren't paid. |
| `whoami.mjs` | Who Am I?: first clue, countdown into the second, one guess | Waits for the game's real 30-second timer. |
| `multiplayer.mjs` | Two phones on one clock: start a room, join with the code, both guess | Keeps both players marked as present, because the slowed pages send that signal too rarely. Deletes old rooms first. Writes `multiplayer-host` and `multiplayer-guest`. |
| `levelup.mjs` | Open a level, finish it, level unlocked, result, daily reward, map | |
| `league.mjs` | The week's table, then the winner screen | Ends the league week with the game's test-only admin route. Local only. |
| `theme.mjs` | Map and question in dark and light, following the device setting | |
| `desktop.mjs` | The window widening into a desktop layout | Built from screenshots, so no slow motion needed. |
| `hero.mjs` | Desktop home page: pick Football, then two questions | Full story hero. The pointer goes back to the edge after each click, so no answer looks hovered. |
| `hero-phone.mjs` | Physics map, open a level, two questions | Full story hero on phones, where the desktop recording is too small. |
| `round.mjs` | Phone: pick Crypto, first card, then the last answer and score | No account. |
| `guest.mjs` | Guest map with locks, second free level ends, sign-up page | Matches the guest rule of Dec 2026: two free levels per topic. |
| `topics.mjs` | Switch from Bible to Football and back | |
| `feedback.mjs` | Right answer, next card, wrong answer | |
| `stills.mjs` | Phone and desktop screenshots for the Mobile and Web sections | Writes to `public/images/work/character-guess/screens/`. Delete any it makes that the page doesn't use. |

Each script writes the video to `public/videos/work/character-guess/` and its still to
`public/images/work/character-guess/clips/`. Raise `VERSION` in `lib.mjs` when a published clip changes.
