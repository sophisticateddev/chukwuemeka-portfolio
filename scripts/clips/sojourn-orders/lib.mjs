// Helpers for recording Sojourn Orders clips from an isolated local copy of the app, with demo data.
// See README.md. Refuses to run against anything that isn't on this machine.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { mkdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const need = (key) => process.env[key] ?? (() => { throw new Error(`Set ${key} (see README.md)`); })();
export const OUT = need("SO_OUT");
export const BASE = process.env.SO_BASE ?? "http://localhost:3200";
if (!["localhost", "127.0.0.1"].includes(new URL(BASE).hostname)) throw new Error(`Not a local address: ${new URL(BASE).host}`);

/**
 * Real-time capture can't keep up with fast movement (about 25 real changes a second, however many frames arrive).
 * So the whole page runs this many times slower while recording, and the video is sped back up to normal.
 */
export const SLOW = Number(process.env.SO_SLOW ?? 5);
/** One frame of the finished 60fps video, in real seconds while recording. */
const STEP = SLOW / 60;

const { chromium } = createRequire(import.meta.url)("playwright");

/** 2x has to be set at launch: the screencast ignores a context's deviceScaleFactor. */
export const launch = () => chromium.launch({ channel: "chromium", args: ["--force-device-scale-factor=2", "--hide-scrollbars"] });

/** A fresh phone (or desktop). Only requests to this machine are allowed. `blocked` lists anything else it tried. */
export async function device(browser, { theme = "light", width = 390, height = 844, storage = {}, mobile, realDate = false, serviceWorkers = "block" } = {}) {
  const phone = mobile ?? width < 700;
  const context = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: 2, isMobile: phone, hasTouch: phone,
    colorScheme: theme, locale: "en-GB", serviceWorkers,
  });
  const blocked = [];
  await context.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (["localhost", "127.0.0.1"].includes(url.hostname) || ["data:", "blob:"].includes(url.protocol)) return route.continue();
    blocked.push(url.host);
    return route.abort();
  });
  await context.addInitScript((entries) => {
    for (const [k, v] of entries) if (localStorage.getItem(k) === null) localStorage.setItem(k, v);
  }, Object.entries(storage));
  // Slows every clock the page can see by the same amount, so movement keeps its real timing once sped up.
  // Frame callbacks fire once per finished-video frame, because some effects (confetti) count frames, not time.
  await context.addInitScript(({ slow, step, realDate }) => {
    const RealDate = Date, realNow = RealDate.now.bind(RealDate), perf = performance.now.bind(performance);
    const date0 = realNow(), perf0 = perf();
    const now = () => Math.floor(date0 + (realNow() - date0) / slow);
    const perfNow = () => perf0 + (perf() - perf0) / slow;
    // Pages that compare dates with the server's real clock can keep the real date
    if (!realDate) {
      window.Date = class extends RealDate {
        constructor(...args) { if (args.length) super(...args); else super(now()); }
        static now() { return now(); }
      };
    }
    performance.now = perfNow;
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
    // The browser's own smooth scrolling keeps real time, so it is redrawn on the page's slower clock.
    const into = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (options) {
      if (options?.behavior !== "smooth") return into.call(this, options);
      window.__glide(this, parseFloat(getComputedStyle(this).scrollMarginTop) || 0, 520);
    };
    /** Scrolls the element's scrolling area until the element sits `gap` pixels below that area's top. */
    window.__glide = (element, gap, ms) => {
      let area = element.parentElement;
      while (area && !(/auto|scroll/.test(getComputedStyle(area).overflowY) && area.scrollHeight > area.clientHeight)) area = area.parentElement;
      area ??= document.scrollingElement; // the page itself scrolls
      const from = area.scrollTop;
      const wanted = from + element.getBoundingClientRect().top - area.getBoundingClientRect().top - gap;
      const end = Math.max(0, Math.min(wanted, area.scrollHeight - area.clientHeight));
      let t0;
      const move = (t) => {
        t0 ??= t;
        const k = Math.min(1, (t - t0) / ms), eased = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
        area.scrollTo({ top: from + (end - from) * eased, behavior: "instant" });
        if (k < 1) requestAnimationFrame(move);
      };
      requestAnimationFrame(move);
    };
  }, { slow: SLOW, step: STEP, realDate });
  const page = await context.newPage();
  page.on("pageerror", (e) => console.log("page error:", e.message));
  // CSS and Web Animations follow the browser's own timeline, which has to be slowed separately
  const cdp = await context.newCDPSession(page);
  await cdp.send("Animation.enable");
  await cdp.send("Animation.setPlaybackRate", { playbackRate: 1 / SLOW });
  return { context, page, blocked };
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
  const light = await page.evaluate(() => !matchMedia("(prefers-color-scheme: dark)").matches);
  await page.evaluate(([px, py, light]) => {
    const dot = document.createElement("div");
    dot.setAttribute("aria-hidden", "true");
    dot.style.cssText = `position:fixed;left:${px - 22}px;top:${py - 22}px;width:44px;height:44px;border-radius:50%;z-index:2147483647;pointer-events:none;${light ? "background:rgba(20,24,32,.22);border:1.5px solid rgba(255,255,255,.95);box-shadow:0 2px 12px rgba(0,0,0,.4)" : "background:rgba(255,255,255,.38);border:1.5px solid rgba(255,255,255,.85);box-shadow:0 2px 10px rgba(0,0,0,.35)"}`;
    document.documentElement.append(dot);
    dot.animate(
      [{ opacity: 0, transform: "scale(1.35)" }, { opacity: 1, transform: "scale(1)", offset: 0.3 }, { opacity: 1, transform: "scale(.86)", offset: 0.5 }, { opacity: 0, transform: "scale(1.2)" }],
      { duration: 620, easing: "cubic-bezier(.23,1,.32,1)" },
    ).finished.then(() => dot.remove());
  }, [x, y, light]);
  await wait(page, 270);
  await (page.viewportSize().width < 700 ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
  if (after) await wait(page, after);
}

/** Scrolls smoothly until an element sits `gap` pixels below the top of its scrolling area, then waits. */
export async function glide(page, locator, { gap = 16, ms = 700 } = {}) {
  await locator.evaluate((el, [g, time]) => window.__glide(el, g, time), [gap, ms]);
  await wait(page, ms + 100);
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
  /** `earlier` starts the shot that many real seconds in the past (frames are captured all the time). */
  start(earlier = 0) { this.shots.push({ from: Date.now() / 1000 - earlier }); }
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

/** Where finished clips go. Bump the version when a clip changes, because browsers cache them for a long time. */
export const VERSION = 1;
const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
export const VIDEOS = path.join(ROOT, "public/videos/work/sojourn-orders");
export const STILLS = path.join(ROOT, "public/images/work/sojourn-orders/clips");

/** Writes the web video and the still shown before it plays (taken `still` seconds in), then reports on them. */
export function publish(name, master, { still = 0, crf, width } = {}) {
  mkdirSync(VIDEOS, { recursive: true });
  mkdirSync(STILLS, { recursive: true });
  const video = path.join(VIDEOS, `${name}.v${VERSION}.mp4`);
  encode(master, video, { ...(crf && { crf }), width });
  still = Math.min(still, seconds(video) - 0.5);
  ffmpeg(["-ss", String(still), "-i", video, "-frames:v", "1", "-vf", "scale=in_range=tv:out_range=full:in_color_matrix=bt709:out_color_matrix=bt601", "-q:v", "3", path.join(STILLS, `${name}.jpg`)]);
  console.log(`${name}: ${seconds(video).toFixed(1)}s, ${Math.round(statSync(video).size / 1000)} KB, about ${smoothness(video)} real changes a second while moving`);
  return video;
}


/** Demo people from the app's own seed (supabase/seed.sql). Every local code is 123456. The seeded admin is renamed "Sam". */
export const PEOPLE = { sam: "07700 900001", mark: "07700 900002", dave: "07700 900003", priya: "07700 900004" };
export const PIN = "2580";

/** Signs in off camera as the app's own tests do: text code, an app-lock PIN for approvers, then skip the tips. */
export async function signIn(page, who) {
  await page.goto(`${BASE}/signin`);
  await page.getByLabel("Your mobile number").fill(PEOPLE[who]);
  await page.getByRole("button", { name: "Text me a code" }).click();
  await page.getByLabel("Enter the code").fill("123456");
  const setup = page.getByRole("heading", { name: "Choose a 4-digit PIN" });
  const skip = page.getByRole("button", { name: "Skip" });
  await setup.or(skip).waitFor({ timeout: 60000 });
  if (await setup.isVisible()) {
    for (const round of [1, 2]) {
      if (round === 2) await page.getByRole("heading", { name: "Enter it again" }).waitFor();
      for (const d of PIN) await page.getByRole("button", { name: d, exact: true }).click();
    }
  }
  await skip.click();
  await skip.waitFor({ state: "hidden" });
  await page.getByRole("heading", { name: "Your orders" }).waitFor();
}

/**
 * A thumb swipe across `locator`: a soft circle lands, follows the finger and lifts off.
 * `share` is how far across, as a share of its width: right if positive, left if negative.
 * Mouse events, as the app's own swipe tests use, so its drag code sees a real pointer.
 * `linger` holds the finger still at the end before letting go, so the screen's "letting go will act" state can be read.
 */
export async function swipe(page, locator, share, { ms = 520, hold = 140, linger = 0 } = {}) {
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  const y = box.y + box.height / 2;
  const from = share > 0 ? box.x + box.width * 0.22 : box.x + box.width * 0.78;
  const light = await page.evaluate(() => !matchMedia("(prefers-color-scheme: dark)").matches);
  await page.evaluate(([px, py, light]) => {
    const dot = document.createElement("div");
    dot.id = "__finger";
    dot.setAttribute("aria-hidden", "true");
    dot.style.cssText = `position:fixed;left:${px - 22}px;top:${py - 22}px;width:44px;height:44px;border-radius:50%;z-index:2147483647;pointer-events:none;${light ? "background:rgba(20,24,32,.22);border:1.5px solid rgba(255,255,255,.95);box-shadow:0 2px 12px rgba(0,0,0,.4)" : "background:rgba(255,255,255,.38);border:1.5px solid rgba(255,255,255,.85);box-shadow:0 2px 10px rgba(0,0,0,.35)"}`;
    document.documentElement.append(dot);
    dot.animate([{ opacity: 0, transform: "scale(1.35)" }, { opacity: 1, transform: "scale(1)" }], { duration: 220, easing: "cubic-bezier(.23,1,.32,1)", fill: "forwards" });
  }, [from, y, light]);
  await wait(page, 260);
  await page.mouse.move(from, y);
  await page.mouse.down();
  await wait(page, hold);
  const steps = Math.round(ms / (1000 / 60));
  for (let i = 1; i <= steps; i++) {
    const k = i / steps, eased = 1 - (1 - k) ** 2; // quick start, easing off like a thumb
    const x = from + box.width * share * eased;
    await page.mouse.move(x, y);
    await page.evaluate(([px]) => { const d = document.getElementById("__finger"); if (d) d.style.left = `${px - 22}px`; }, [x]);
    await wait(page, 1000 / 60);
  }
  if (linger) await wait(page, linger);
  await page.mouse.up();
  await page.evaluate(() => {
    const d = document.getElementById("__finger");
    d?.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.2)" }], { duration: 260, easing: "ease-out", fill: "forwards" }).finished.then(() => d.remove());
  });
}

/** Taps a field, clears it and types like a thumb, one key at a time on the page's slower clock */
export async function type(page, locator, text, { perKey = 110 } = {}) {
  await tap(page, locator);
  await locator.selectText().catch(() => {});
  await page.keyboard.press("Backspace");
  for (const ch of text) {
    await page.keyboard.type(ch);
    await wait(page, perKey);
  }
}
