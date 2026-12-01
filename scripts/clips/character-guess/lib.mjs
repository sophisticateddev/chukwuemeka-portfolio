// Helpers for recording Character Guess clips from an isolated local copy of the game.
// See README.md. Refuses to run against anything that isn't on this machine.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { mkdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import path from "node:path";

const need = (key) => process.env[key] ?? (() => { throw new Error(`Set ${key} (see README.md)`); })();
export const GAME_DIR = need("CG_DIR");
export const OUT = need("CG_OUT");
export const API = process.env.CG_API ?? "http://localhost:8799";
export const BASE = process.env.CG_BASE ?? "http://localhost:8090";
const DATABASE_URL = need("CG_DATABASE_URL");
for (const url of [API, BASE, DATABASE_URL]) {
  if (!["localhost", "127.0.0.1"].includes(new URL(url).hostname)) throw new Error(`Not a local address: ${new URL(url).host}`);
}

/**
 * Real-time capture can't keep up with fast movement (about 25 real changes a second, however many frames arrive).
 * So the whole page runs this many times slower while recording, and the video is sped back up to normal.
 */
export const SLOW = Number(process.env.CG_SLOW ?? 5);
/** One frame of the finished 60fps video, in real seconds while recording. */
const STEP = SLOW / 60;

const { chromium } = createRequire(import.meta.url)("playwright");
export const sql = createRequire(path.join(GAME_DIR, "backend/package.json"))("postgres")(DATABASE_URL, { max: 2, onnotice() {} });

/** A confirmed demo account (or the existing one), signed in through the real routes. */
export async function account(username) {
  const email = `${username.toLowerCase()}@example.test`;
  const password = "demo-only-password";
  const post = (route, body) =>
    fetch(API + route, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const [existing] = await sql`SELECT id FROM auth_users WHERE email = ${email}`;
  if (!existing) {
    const res = await post("/auth/signup", { email, password, username, dateOfBirth: "1990-01-01" });
    if (!res.ok) throw new Error(`Sign-up failed: ${res.status} ${await res.text()}`);
    await sql`UPDATE auth_users SET email_confirmed = true WHERE email = ${email}`;
  }
  let res = await post("/auth/signin", { email, password });
  // Two sign-ins in the same second get the same token, which the server rejects: wait a moment and try again
  for (let i = 0; i < 3 && res.status >= 500; i++) {
    await new Promise((done) => setTimeout(done, 1100));
    res = await post("/auth/signin", { email, password });
  }
  if (!res.ok) throw new Error(`Sign-in failed: ${res.status} ${await res.text()}`);
  return res.json();
}

/** The session as the app stores it after a profile refresh. Call after changing a player's data. */
export async function fresh(session) {
  const res = await fetch(`${API}/profiles/me`, { headers: { Authorization: `Bearer ${session.accessToken}` } });
  if (!res.ok) throw new Error(`Profile failed: ${res.status}`);
  return { ...session, user: { ...session.user, ...(await res.json()) } };
}

/** What a regular Bible player's phone would hold: XP, badges already earned, and six finished levels. */
export function regular({ xp = 820, achievements = [], done = 6 } = {}) {
  const stars = [3, 3, 2, 3, 2, 3];
  const levels = Object.fromEntries(Array.from({ length: done }, (_, i) => [i + 1, {
    completed: true, bestScore: 700 + i * 40, bestAccuracy: stars[i % 6] === 3 ? 100 : 80, stars: stars[i % 6],
  }]));
  return {
    bgg_category: "bible",
    bgg_progress: JSON.stringify({ levels }),
    bgg_player: JSON.stringify({
      totalXP: xp, footballXP: 240, questionsAnswered: 96, correctAnswers: 81, dailyChallengesCompleted: 6, currentLoginStreak: 6, achievements,
      levelsCompleted: Object.fromEntries(Object.entries(levels).map(([id, l]) => [id, { score: l.bestScore, stars: l.stars, date: "2026-11-20" }])),
    }),
  };
}

/** 2x has to be set at launch: the screencast ignores a context's deviceScaleFactor. */
export const launch = () => chromium.launch({ channel: "chromium", args: ["--force-device-scale-factor=2", "--hide-scrollbars"] });

/** A fresh phone (or desktop) with first-run prompts out of the way. Only local requests are allowed. */
export async function device(browser, { session, theme = "dark", width = 390, height = 844, storage = {}, daysAgo = 0, date0, serverClock = false, mobile } = {}) {
  const phone = mobile ?? width < 700;
  const context = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: 2, isMobile: phone, hasTouch: phone,
    colorScheme: theme, locale: "en-GB", serviceWorkers: "block",
  });
  await context.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (["localhost", "127.0.0.1"].includes(url.hostname) || ["data:", "blob:"].includes(url.protocol)) return route.continue();
    if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return route.continue();
    if (/cookiehub/.test(url.hostname)) {
      return route.fulfill({ contentType: "application/javascript", body: "window.cookiehub={load(){},hasConsented:()=>false,hasAnswered:()=>true,isReady:true,allowAll(){},denyAll(){},allow(){},deny(){}};" });
    }
    return route.abort();
  });
  const seen = Object.fromEntries(["bible", "football", "crypto", "music", "literature", "physics"].map((c) => [c, true]));
  const items = { cg_onboarding_seen: JSON.stringify(seen), ...(session && { bg_session: JSON.stringify(session) }), ...storage };
  await context.addInitScript((entries) => {
    for (const [k, v] of entries) if (localStorage.getItem(k) === null) localStorage.setItem(k, v);
  }, Object.entries(items));
  // Slows every clock the page can see by the same amount, so movement keeps its real timing once sped up.
  // Frame callbacks fire once per finished-video frame, because some effects (confetti) count frames, not time.
  // daysAgo also moves the date back: the Daily Challenge is picked by date, so it gives that day's real challenge.
  await context.addInitScript(({ slow, step, shift, start, serverClock }) => {
    const RealDate = Date, realNow = RealDate.now.bind(RealDate), perf = performance.now.bind(performance);
    const date0 = start ?? realNow(), perf0 = perf();
    const now = () => Math.floor(date0 - shift + (realNow() - date0) / slow);
    const perfNow = () => perf0 + (perf() - perf0) / slow;
    window.Date = class extends RealDate {
      constructor(...args) {
        if (!args.length) return super(now());
        // Multiplayer rounds are timed by the server. Its timestamps are moved onto the page's slower clock,
        // so countdowns stay right. Only for times made during this recording.
        if (serverClock && args.length === 1 && typeof args[0] === "string" && /^\d{4}-\d\d-\d\d[T ]/.test(args[0])) {
          const real = RealDate.parse(args[0]);
          if (real > date0 - 120000) return super(Math.round(date0 + (real - date0) / slow));
        }
        super(...args);
      }
      static now() { return now(); }
    };
    performance.now = perfNow;
    // Confetti normally runs in a worker, which keeps real time. Without this it falls back to the page, which is slowed.
    delete window.OffscreenCanvas;
    const { setTimeout: later, setInterval: every } = window;
    window.setTimeout = (fn, ms = 0, ...args) => later(fn, ms * slow, ...args);
    window.setInterval = (fn, ms = 0, ...args) => every(fn, ms * slow, ...args);
    let queue = new Map(), id = 0, ticking = false, last = 0;
    const raf = window.requestAnimationFrame.bind(window);
    const tick = () => {
      // Ticks sit on a shared grid (real time, in steps), so the recorder knows when each one happened
      const slot = Math.floor((performance.timeOrigin + perf()) / (step * 1000));
      if (slot === last) return raf(tick);
      last = slot;
      const run = queue, t = perfNow();
      queue = new Map();
      for (const fn of run.values()) { try { fn(t); } catch (e) { reportError(e); } }
      if (queue.size) raf(tick); else ticking = false;
    };
    window.requestAnimationFrame = (fn) => {
      queue.set(++id, fn);
      if (!ticking) { ticking = true; raf(tick); }
      return id;
    };
    window.cancelAnimationFrame = (n) => { queue.delete(n); };
  }, { slow: SLOW, step: STEP, shift: daysAgo * 86400000, start: date0, serverClock });
  const page = await context.newPage();
  page.on("pageerror", (e) => console.log("page error:", e.message));
  // CSS and Web Animations follow the browser's own timeline, which has to be slowed separately
  const cdp = await context.newCDPSession(page);
  await cdp.send("Animation.enable");
  await cdp.send("Animation.setPlaybackRate", { playbackRate: 1 / SLOW });
  return { context, page };
}

/** Waits for an amount of finished-video time. Use this, not page.waitForTimeout. */
export const wait = (page, ms) => page.waitForTimeout(ms * SLOW);

/** Shows a soft circle where the finger lands, then clicks. */
export async function tap(page, locator, { before = 350, after = 0 } = {}) {
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  if (!box) throw new Error("Nothing to tap");
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await wait(page, before);
  await page.evaluate(([px, py]) => {
    const dot = document.createElement("div");
    dot.setAttribute("aria-hidden", "true");
    dot.style.cssText = `position:fixed;left:${px - 22}px;top:${py - 22}px;width:44px;height:44px;border-radius:50%;z-index:2147483647;pointer-events:none;background:rgba(255,255,255,.38);border:1.5px solid rgba(255,255,255,.85);box-shadow:0 2px 10px rgba(0,0,0,.35)`;
    document.documentElement.append(dot);
    dot.animate(
      [{ opacity: 0, transform: "scale(1.35)" }, { opacity: 1, transform: "scale(1)", offset: 0.3 }, { opacity: 1, transform: "scale(.86)", offset: 0.5 }, { opacity: 0, transform: "scale(1.2)" }],
      { duration: 620, easing: "cubic-bezier(.23,1,.32,1)" },
    ).finished.then(() => dot.remove());
  }, [x, y]);
  await wait(page, 270);
  await (page.viewportSize().width < 700 ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
  if (after) await wait(page, after);
}

/**
 * Captures real browser frames with their timestamps. Wrap what should be kept in
 * start()/stop(): each pair is one shot, and shots are joined with a short dissolve.
 */
export class Recorder {
  constructor(page, name) {
    this.page = page;
    this.dir = path.join(OUT, "frames", name);
    this.frames = [];
    this.shots = [];
    rmSync(this.dir, { recursive: true, force: true });
    mkdirSync(this.dir, { recursive: true });
  }
  async open() {
    const { width, height } = this.page.viewportSize();
    this.cdp = await this.page.context().newCDPSession(this.page);
    this.cdp.on("Page.screencastFrame", (f) => {
      const file = path.join(this.dir, `${String(this.frames.length).padStart(6, "0")}.jpg`);
      writeFileSync(file, Buffer.from(f.data, "base64"));
      this.frames.push({ file, t: f.metadata.timestamp });
      this.cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
    });
    await this.cdp.send("Page.startScreencast", { format: "jpeg", quality: 96, everyNthFrame: 1, maxWidth: width * 2, maxHeight: height * 2 });
  }
  start() { this.shots.push({ from: Date.now() / 1000 }); }
  stop() { this.shots.at(-1).to = Date.now() / 1000; }
  async close() { await this.cdp.send("Page.stopScreencast"); }

  /**
   * Builds each shot one finished-video frame at a time, then joins them. Each frame uses the newest capture just
   * before the page's next tick, so every step of movement appears once. Returns the joined (near-lossless) file.
   */
  join(output, { dissolve = 0.25 } = {}) {
    const parts = this.shots.map(({ from, to }, i) => {
      const lines = [];
      let n = -1, file;
      for (let t = Math.ceil(from / STEP) * STEP + STEP * 0.9; t < to; t += STEP) {
        while (n + 1 < this.frames.length && this.frames[n + 1].t <= t) n++;
        if (n < 0) continue;
        file = this.frames[n].file;
        lines.push(`file '${file}'\nduration ${(1 / 60).toFixed(6)}`);
      }
      if (!lines.length) throw new Error(`Shot ${i + 1} has no frames`);
      const list = path.join(this.dir, `shot-${i}.txt`), shot = path.join(this.dir, `shot-${i}.mp4`);
      writeFileSync(list, lines.join("\n"));
      ffmpeg(["-f", "concat", "-safe", "0", "-i", list, "-vf", "setpts=N/60/TB,format=yuv444p", "-r", "60", "-c:v", "libx264", "-preset", "veryfast", "-crf", "8", shot]);
      return { file: shot, length: seconds(shot) };
    });
    let last = "[0:v]", total = parts[0].length;
    const chain = parts.slice(1).map((part, i) => {
      const step = `${last}[${i + 1}:v]xfade=transition=fade:duration=${dissolve}:offset=${(total - dissolve).toFixed(3)}[x${i}]`;
      last = `[x${i}]`;
      total += part.length - dissolve;
      return step;
    });
    const inputs = parts.flatMap((p) => ["-i", p.file]);
    ffmpeg([...inputs, ...(chain.length ? ["-filter_complex", chain.join(";"), "-map", last] : []), "-c:v", "libx264", "-preset", "veryfast", "-crf", "8", output]);
    return output;
  }
}

export const ffmpeg = (args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });
export const seconds = (file) =>
  Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString());

/**
 * The web version: silent H.264 that every browser plays, ready to start before it has fully loaded.
 * Colour: the captured JPEGs are full-range BT.601 and browsers expect limited-range BT.709, or colours shift.
 * Marking the brightness curve as sRGB (what a browser draws) keeps Safari's colours matching Chrome's.
 * Quality: aq-mode 3 gives dark areas more detail. Without it, faint outlines break up as they fade in.
 */
export function encode(input, output, { crf = 26, width } = {}) {
  const resize = width ? `${width}:-2:flags=lanczos:` : "";
  ffmpeg(["-i", input, "-an", "-c:v", "libx264", "-preset", "veryslow", "-profile:v", "high", "-crf", String(crf), "-aq-mode", "3", "-aq-strength", "1.4",
    "-vf", `scale=${resize}in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p,setparams=range=tv:color_primaries=bt709:color_trc=iec61966-2-1:colorspace=bt709`,
    "-color_range", "tv", "-color_primaries", "bt709", "-color_trc", "iec61966-2-1", "-colorspace", "bt709", "-movflags", "+faststart", output]);
}

/** Puts a demo player back to "played every day until yesterday", so today's game extends the streak. */
export async function resetDaily(userId, { streak = 6, coins = 340, xp = 1240 } = {}) {
  await sql`DELETE FROM daily_completions WHERE user_id = ${userId}`;
  // Earlier recordings must not show through: a pending league result would cover the screen
  await sql`UPDATE league_placements SET acknowledged_at = now() WHERE user_id = ${userId} AND acknowledged_at IS NULL`;
  await sql`DELETE FROM leaderboard WHERE user_id = ${userId}`;
  await sql`DELETE FROM coin_transactions WHERE user_id = ${userId}`;
  await sql`DELETE FROM streak_log WHERE user_id = ${userId}`;
  await sql`UPDATE profiles SET current_login_streak = ${streak}, longest_login_streak = ${streak}, coins = ${coins}, xp = ${xp},
    lives = 5, last_played_at = (now() AT TIME ZONE 'UTC')::date - 1 WHERE id = ${userId}`;
  for (let i = streak; i >= 1; i--) {
    await sql`INSERT INTO streak_log (user_id, log_date, streak_count, source)
      VALUES (${userId}, (now() AT TIME ZONE 'UTC')::date - ${i}::int, ${streak - i + 1}, 'daily_challenge')`;
  }
}

const TABLES = { bible: "questions", football: "football_questions", crypto: "crypto_questions", music: "music_questions", literature: "literature_questions", physics: "physics_questions" };
/** The right answer to the question on screen. */
export async function answerTo(page, category = "bible") {
  const question = (await page.locator("h2").last().innerText()).trim();
  const rows = await sql`SELECT answer FROM ${sql(TABLES[category])} WHERE trim(question) = ${question}`;
  if (!rows.length) throw new Error(`No answer found for: ${question}`);
  return { question, answer: rows[0].answer };
}

/** The same, for the quick round on the home page, whose question isn't the last heading on the page. */
export async function roundAnswer(page, category) {
  const question = (await page.locator("h1,h2,h3,p").filter({ hasText: /\?\s*$/ }).first().innerText()).trim();
  const rows = await sql`SELECT answer FROM ${sql(TABLES[category])} WHERE trim(question) = ${question}`;
  if (!rows.length) throw new Error(`No answer found for: ${question}`);
  return { question, answer: rows[0].answer };
}

/** The four answer rows of the card on screen. */
export const answerRows = (page) => page.locator("button.rounded-2xl.border-2");

/**
 * How many times a second the picture really changes while something is moving. Counting frames isn't enough:
 * a 60fps file can repeat each frame. Phone clips should score above 50.
 */
export function smoothness(file) {
  const w = 260;
  const [vw, vh] = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "stream=width,height", "-of", "csv=p=0", file]).toString().split(",").map(Number);
  const h = Math.round((w * vh) / vw), size = w * h;
  const raw = execFileSync("ffmpeg", ["-loglevel", "error", "-i", file, "-vf", `scale=${w}:${h}:flags=area,format=gray`, "-f", "rawvideo", "-"], { maxBuffer: 2 ** 30 });
  const change = [];
  for (let f = 1; f < raw.length / size; f++) {
    let sum = 0;
    for (let i = 0; i < size; i += 5) sum += Math.abs(raw[f * size + i] - raw[(f - 1) * size + i]);
    change.push(sum / (size / 5));
  }
  const moving = change.filter((_, i) => change.slice(Math.max(0, i - 3), i + 4).filter((c) => c > 0.15).length >= 2);
  return Math.round((60 * moving.filter((c) => c > 0.02).length) / (moving.length || 1));
}

/** Made-up players for the league and rooms. */
export const CAST = ["Kemi", "Tobi", "Maya", "Leo", "Priya", "Noah", "Zara", "Femi", "Ines", "Samuel", "Grace", "Omar"];

/** Gets a weekly league going through the game's own scoring route, so ranks and zones are the game's. */
export async function league(me) {
  const [season] = await sql`SELECT id FROM league_seasons WHERE status = 'active'`;
  await sql`DELETE FROM leaderboard`;
  await sql`DELETE FROM league_xp_events`;
  await sql`DELETE FROM league_placements WHERE season_id = ${season.id}`;
  await sql`DELETE FROM league_cohorts WHERE season_id = ${season.id}`;
  const sessions = [];
  for (const name of CAST) sessions.push(await account(name));
  const play = async (session, rounds, correct) => {
    for (let i = 0; i < rounds; i++) {
      const res = await fetch(`${API}/game/sync`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.accessToken}` },
        body: JSON.stringify({ gameMode: "solo", score: correct * 100, correctAnswers: correct, totalQuestions: 10, category: "bible", stars: 3, idempotencyKey: randomUUID() }),
      });
      if (!res.ok) throw new Error(`Scoring failed: ${res.status} ${await res.text()}`);
    }
  };
  // Rounds and right answers per player: a spread of scores, with "me" starting in second place
  const form = [[4, 9], [4, 7], [3, 8], [3, 6], [3, 4], [2, 9], [2, 7], [2, 5], [2, 3], [1, 9], [1, 6], [1, 3]];
  for (const [i, session] of sessions.entries()) await play(session, ...form[i]);
  if (me) await play(me, 4, 8);
  return season.id;
}

/** Where finished clips go. Bump the version when a clip changes, because browsers cache them for a long time. */
export const VERSION = 1;
const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
export const VIDEOS = path.join(ROOT, "public/videos/work/character-guess");
export const STILLS = path.join(ROOT, "public/images/work/character-guess/clips");

/** Writes the web video and the still shown before it plays (taken `still` seconds in), then reports on them. */
export function publish(name, master, { still = 0, crf, width } = {}) {
  mkdirSync(VIDEOS, { recursive: true });
  mkdirSync(STILLS, { recursive: true });
  const video = path.join(VIDEOS, `${name}.v${VERSION}.mp4`);
  encode(master, video, { ...(crf && { crf }), width });
  ffmpeg(["-ss", String(still), "-i", video, "-frames:v", "1", "-vf", "scale=in_range=tv:out_range=full:in_color_matrix=bt709:out_color_matrix=bt601", "-q:v", "3", path.join(STILLS, `${name}.jpg`)]);
  console.log(`${name}: ${seconds(video).toFixed(1)}s, ${Math.round(statSync(video).size / 1000)} KB, about ${smoothness(video)} real changes a second while moving`);
  return video;
}

/** Badges a regular player already has, so pop-ups don't cover the screen. */
export const BADGES = ["first_steps", "on_a_roll", "speed_demon", "bible_beginner", "scripture_student", "daily_devotion", "ot_scholar", "nt_scholar"];
