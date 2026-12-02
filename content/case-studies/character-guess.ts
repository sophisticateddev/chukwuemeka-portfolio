import type { CaseStudy } from "@/lib/case-study";
import { phone, screen, wide } from "./character-guess-media";

const host = phone("multiplayer-host", "Multiplayer on the host’s phone: starting a room, a player joining, and both guessing the character", "Host");
const friend = phone("multiplayer-guest", "Multiplayer on the second phone: joining with the room code and typing a guess", "Friend");
const daily = phone("daily", "The Daily Challenge: opening it, answering the first question, the next card, then the last answer and the score");
const whoAmI = phone("whoami", "Who Am I: the first clue, the timer running out, a second clue and the guess");
const levelUp = phone("levelup", "Level up: opening a level from the map, finishing it and unlocking the next one");
const league = phone("league", "The weekly league table, then the winner screen at the end of the week");
const theme = phone("theme", "The same level map and question switching between dark and light themes");
const desktop = wide("desktop", "The game’s window widening from a phone to a desktop, where the bottom bar turns into a sidebar");
const hero = wide("hero", "The game’s home page on desktop: picking Football, a card dealing in, then two questions answered correctly");
const heroPhone = phone("hero-phone", "The game on a phone: opening a physics level from the map, a card dealing in, then two questions answered correctly");
const round = phone("round", "Picking Crypto on the home page, answering the first card, then the last one and the score, with an offer to create an account");
const guest = phone("guest", "A guest’s Football map with later levels locked, the end of the second free level, and the sign-up page for the third");
const topics = phone("topics", "Switching from the Bible level map to the Football one, which has its own ranks and unlocked levels, and back");
const feedback = phone("feedback", "A right answer turning green, the next card flicking in, then a wrong answer turning red with the right one shown");

export const characterGuess: CaseStudy = {
  quickLook: {
    headline: "Family game night, made multiplayer.",
    role: "Co-founder and product designer. I designed it end to end and built the front end with Claude Code.",
    keyDecision: 1,
    playable: { note: "A small rebuild of the real game, with real questions." },
    clipsNote: "Recorded from the game with demo players.",
    groups: [
      {
        title: "Three ways to play",
        layout: "ways",
        scenes: [
          {
            title: "Multiplayer",
            caption: "Share a room code, then race to name the character.",
            media: [host, friend],
          },
          {
            title: "Daily Challenge",
            caption: "Seven questions a day, with a streak to keep alive.",
            media: [daily],
          },
          {
            title: "Who Am I?",
            caption: "Five clues, one guess. Guess early for more stars.",
            media: [whoAmI],
          },
        ],
      },
      {
        title: "Reasons to come back",
        layout: "return",
        scenes: [
          {
            title: "Level up",
            caption: "Pass a level to unlock the next one.",
            media: [levelUp],
          },
          {
            title: "Weekly league",
            caption: "Finish near the top and move up a league.",
            media: [league],
          },
        ],
      },
      {
        title: "One system, every screen",
        layout: "system",
        scenes: [
          {
            title: "Light and dark",
            caption: "Both themes follow the device’s own setting.",
            media: [theme],
          },
          {
            title: "Phone to desktop",
            caption: "On wide screens, the bottom bar becomes a sidebar.",
            media: [desktop],
          },
        ],
      },
    ],
    proof: {
      results: [
        { value: "100+", label: "beta players, all word of mouth" },
        { value: "3,000+", label: "questions across 6 live topics" },
        { value: "50", label: "levels in each topic" },
        { value: "320px–4K", label: "one responsive design system" },
      ],
      facts: [
        { label: "I designed", value: "The product, every screen and the design system." },
        { label: "I built with AI", value: "The front end, using Claude Code." },
        { label: "With", value: "Patrick Aziken (backend and QA) and Gideon Idam (product and marketing)." },
      ],
    },
  },
  headline:
    "Family game night, turned into a live multiplayer game for 100+ players.",
  status: "Live beta",
  liveUrl: "https://characterguess.com",
  roles: ["Designed end to end", "Built with AI (Claude Code)", "Shipped to production", "Team of three"],
  summary: {
    problem:
      "Our family’s favourite game night, guessing characters from quotes, only worked when we were in the same room with someone willing to write the clues.",
    did:
      "I designed the product end to end, then built the front end with Claude Code alongside a backend engineer and a PM, from prototype to a live web app.",
    result:
      "A live, installable game with 6 topics, 50 levels in each and 100+ beta players, grown entirely by word of mouth. 30 of them have come back to play again (2 December 2026).",
  },
  metrics: [
    { value: "100+", label: "beta players, all word of mouth" },
    { value: "3,000+", label: "questions across 6 live topics" },
    { value: "50", label: "levels in each topic" },
    { value: "320px–4K", label: "one responsive design system" },
  ],
  hero: { clip: hero, phoneClip: heroPhone },
  clipsNote: "Recorded from the game with demo players.",
  meta: [
    { label: "Role", value: "Co-founder · product design & front-end (with AI)" },
    { label: "Team", value: "Three of us: design, engineering and product" },
    { label: "Timeline", value: "Aug 2025 – present" },
    { label: "Shipped", value: "Work started Aug 2025 · live 10–11 July 2026" },
    { label: "Platform", value: "Installable web app (PWA): mobile, tablet, desktop" },
  ],

  origin: {
    takeaway: "It started at our dining table, and that’s still the test every feature has to pass.",
    body: [
      "On family game nights, my wife would write out quotes and clues about characters and we’d take turns guessing who said them. It never failed. Kids, adults, competitive cousins: everyone leaned in, because a good clue makes you feel clever the moment it clicks.",
      "The problem was that it only worked in that room, and only when someone did the work of writing clues. I wanted to bottle that feeling into something anyone could open on a phone, play in two minutes, and share with the people they love.",
    ],
  },

  flows: {
    takeaway: "Six moments that make it a game, as they play today.",
    items: [
      {
        title: "Pick a topic, play a round",
        what: "Choose one of six topics on the home page and ten questions deal straight onto a deck of cards. No account.",
        why: "People wanted to play the moment someone shared a link, so the first round comes before any sign-up.",
        media: [round],
      },
      {
        title: "Daily Challenge",
        what: "Seven questions, chosen by the date, ending in stars, a score and a streak.",
        why: "A short round that changes every day gives people a reason to come back, and a streak worth protecting.",
        media: [daily],
      },
      {
        title: "Who Am I?",
        what: "Clues about one character arrive one at a time, on a timer. You get a single guess.",
        why: "It recreates the ‘oh, I know this!’ moment from game night, and guessing early earns more stars.",
        media: [whoAmI],
      },
      {
        title: "Multiplayer",
        what: "One player starts a room and shares the code. Others join on their own phones, and everyone races to name the character behind the quote.",
        why: "It’s the original game night, without needing the same room or someone to write the clues.",
        media: [host, friend],
      },
      {
        title: "Level up",
        what: "Pass a level and the next one opens on the map, with its own rank name.",
        why: "Progress reads as a path, not a list: you can see what you’ve done and what comes next.",
        media: [levelUp],
      },
      {
        title: "Weekly league",
        what: "Players compete in small weekly tables. When the week ends, the top places move up a league.",
        why: "One global leaderboard only motivates the top few. Smaller leagues give everyone a race they can win.",
        media: [league],
      },
    ],
  },

  context: {
    takeaway: "The challenge: make a learning game feel like a party game, for ages 10 to 70, on any device.",
    body: [
      "Most knowledge games fall into one of two traps. They’re either educational and dull, or fun but shallow. We wanted the curiosity loop of a good clue, the competition of a leaderboard, and content people actually care about, starting with the Bible and football.",
      "Our audience is unusually wide: families, church youth groups, football fans, classrooms. Most play on phones over mobile data, so it had to be fast, light and work without an app store.",
    ],
    constraints: [
      "Just three of us, with no dedicated QA and no marketing budget",
      "Young players, so parental consent and safety from day one",
      "Must work offline-tolerant on low-end phones and look great on desktop",
      "Content must scale to new categories without a redesign",
    ],
  },

  team: {
    takeaway: "Three people, clear ownership. I owned the experience end to end and built the front end with AI.",
    members: [
      {
        name: "Chukwuemeka Iheonye",
        role: "Co-founder · Product Designer & AI-assisted developer",
        owned:
          "Product and UX direction, design system, every screen and flow, front-end build with Claude Code, accessibility.",
        me: true,
      },
      {
        name: "Patrick Aziken",
        role: "Backend, DevOps & QA",
        owned: "APIs and database, deployment pipeline from development to beta to production, monitoring, end-to-end testing.",
      },
      {
        name: "Gideon Idam",
        role: "Product Manager & Marketing",
        owned: "Roadmap and priorities, beta programme, community growth and player feedback.",
      },
    ],
  },

  insights: {
    takeaway: "What game night and the early beta taught us became the rules we design by.",
    items: [
      {
        title: "The first round has to happen before any sign-up",
        body: "People wanted to play the moment someone shared a link. Asking for an account first broke the spell, so guests can play straight away.",
      },
      {
        title: "Clues beat questions",
        body: "Revealing clues one at a time created the ‘oh, I know this!’ moment from game night. Faster guesses earn more points, which rewards knowledge without punishing slower readers.",
      },
      {
        title: "Not everyone can be number one",
        body: "A single global leaderboard only motivates the top few. Smaller weekly leagues give everyone a race they can actually win.",
      },
      {
        title: "Mastery is per topic",
        body: "A Bible expert is often a football beginner. Treating progress as one score made new categories feel pointless for experts.",
      },
    ],
  },

  decisions: {
    takeaway: "The decisions behind the screens. Each one traded something, on purpose.",
    items: [
      {
        title: "Let guests play first, then ask",
        context: "First-time players often arrive from a link shared in a family or church group chat. A sign-up wall at that moment kills the fun.",
        options: ["Require an account up front", "Unlimited guest play", "Limited guest play, then a reason to sign up"],
        choice: "At first, guests were asked to sign up after three games. Since August 2026 they get two free levels in each topic, plus multiplayer, and a free account opens the rest.",
        why: "Starting costs nothing, so people can try the game first. The August change was about sign-ups: with everything open, guests felt comfortable and saw no need to create an account.",
        tradeoff: "More complexity: guest progress has to move into a new account, and the Daily Challenge and Who Am I? now need one.",
        illustration: { caption: "The second free level ends with the way to the third.", clip: guest },
      },
      {
        title: "Stay a quiz, not a drawing game",
        context: "As the backlog grew, we were tempted by drawing and party features (canvas sketching, chain drawing, projection mode).",
        options: ["Pivot to Pictionary-style drawing", "Keep clue-based multiple choice"],
        choice: "Keep the clue-and-answer core and remove all drawing proposals from the roadmap.",
        why: "Clues work for every age, on every phone, in seconds, and the content scales to any category. Drawing would have doubled the product.",
        tradeoff: "We gave up some party chaos in exchange for a sharper, more accessible core loop.",
      },
      {
        title: "Freeze V1 features to fix the foundations",
        context: "After 11 sprints, tester feedback was clear: new features were arriving faster than old ones felt solid.",
        choice: "Stop new features in V1. Only bug fixes, tester feedback and polish. Everything else moved to the V2 backlog.",
        why: "Trust is the product. A game that loses your streak once won’t get a second chance.",
        tradeoff: "Some exciting features waited months, which was a hard conversation with our most engaged players.",
      },
      {
        title: "Design tokens instead of hard-coded colours",
        context: "The first redesign used hard-coded white overlays, which made a proper light mode impossible.",
        choice: "A semantic token system (glass surface, border, divider, high, mid and low emphasis text) that resolves per theme.",
        why: "Components stopped caring which theme they were in. Light mode went from a rewrite to a token change.",
        tradeoff: "A one-off migration across every screen, but every component since has been faster to build.",
        illustration: { caption: "The same screens, following the device’s own setting.", clip: theme },
      },
      {
        title: "Separate progress for each topic",
        context: "With one shared XP score, a Bible Legend would start football as a Legend too, which makes a new category meaningless.",
        choice: "Separate XP per category, with rank names that match the theme (Seeker to Legend for Bible, Rookie to Legend for football).",
        why: "Every new category becomes a fresh journey, which is exactly what drives people to explore.",
        illustration: { caption: "Switching topic swaps the whole map: ranks, stars and unlocked levels.", clip: topics },
      },
      {
        title: "Generate sound in code, not audio files",
        context: "The audio library added 180 KB and a dozen file downloads, painful on the low-end phones many of our players use.",
        choice: "All 12 sound effects are synthesised in the browser with the Web Audio API.",
        why: "Zero network requests, instant playback, and a lighter app. Audio never auto-plays, and players control sound in settings.",
        tradeoff: "Synth sounds are simpler than produced audio, so we tuned them to feel playful rather than realistic.",
      },
    ],
  },

  evolution: {
    takeaway: "V1 didn’t arrive finished. Here’s what changed along the way, and why.",
    items: [
      { date: "Aug 2025", title: "Prototype in days", body: "Generated a first playable version with an AI app builder to test the core loop at game night before investing in design." },
      { date: "Mar 2026", title: "Open the door", body: "Guest play with a sign-up prompt after three games, plus parental consent for young players." },
      { date: "Apr 2026", title: "Make it fair", body: "Scores, coins and multiplayer moved to server-verified logic so nobody can cheat, while guests can still join rooms. Daily coin limits stopped farming." },
      { date: "Apr 2026", title: "Freeze and stabilise", body: "V1 feature freeze at Sprint 11; kept the quiz format; backlog moved to V2." },
      { date: "May 2026", title: "Own the platform", body: "Moved off a hosted backend to our own API and database, so the platform could grow without vendor limits." },
      { date: "May 2026", title: "Reliable releases", body: "Separate development, beta and production environments, error monitoring and a clearer password reset flow." },
      { date: "Jun 2026", title: "The redesign", body: "Glass-card design language, light and dark themes, football, weekly leagues, notifications, and an app that updates itself." },
      { date: "Jul 2026", title: "Version 1.0 goes live", body: "The first tagged release reached production on 10–11 July." },
      { date: "Aug 2026", title: "Six topics, new rules", body: "Added Crypto, Music, Literature and Physics, two free levels per topic for guests, lives, and leagues of small weekly groups." },
      { date: "Oct 2026", title: "Play looks like play", body: "Levels moved onto a card deck, the home page opens on a round anyone can play, and leagues got a winner screen." },
    ],
  },

  mobile: {
    takeaway: "Designed thumb-first: navigation and answers sit within reach of one thumb.",
    intro: "Most players are on phones, often one-handed on a sofa or in a group. Navigation lives in a bottom bar, answers are full-width targets, and feedback is instant and readable at arm’s length.",
    shots: [
      { src: screen("map-mobile-dark"), alt: "The Bible level map with a four-day streak, the Daily Challenge, Who Am I and levels with stars", caption: "Your journey: progress is a path, not a list." },
      { src: screen("question-mobile-dark"), alt: "A question on a card with a countdown bar, speed multiplier and four answers", caption: "Question, timer and four big targets." },
      { src: screen("answer-mobile-light"), alt: "A correct answer in light mode, marked in green, with the Bible passage it comes from", caption: "Instant feedback, with the source." },
      { src: screen("league-mobile-dark"), alt: "The Silver League table with the promotion zone and days left", caption: "A weekly race you can win." },
      { src: screen("lobby-mobile-dark"), alt: "Multiplayer lobby to start a new game or join with a code", caption: "Multiplayer in two taps." },
      { src: screen("achievements-mobile-dark"), alt: "Achievements, eight of ten unlocked", caption: "Goals for every play style." },
      { src: screen("settings-mobile-dark"), alt: "Settings for sound, animations, messages, explanations and light or dark mode", caption: "Sound, motion and theme are yours to set." },
    ],
  },

  web: {
    takeaway: "On larger screens, navigation moves to a sidebar and the game stays focused in the centre.",
    intro: "Below 1024px, a bottom bar keeps navigation in reach of thumbs. Above it, a fixed sidebar takes over. The question card never stretches across a wide screen; it stays in a readable column so your eyes don’t travel.",
    illustration: { caption: "One layout reflowing from phone to desktop.", clip: desktop },
    shots: [
      { src: screen("map-desktop-dark"), alt: "Desktop level map with sidebar navigation in dark mode", caption: "Sidebar navigation from 1024px up." },
      { src: screen("question-desktop-dark"), alt: "Desktop question card in a centred column", caption: "Focus mode: one readable column." },
      { src: screen("map-desktop-light"), alt: "Desktop level map in light mode", caption: "The same screen in light mode, driven by tokens." },
    ],
  },

  designSystem: {
    takeaway: "One token system powers both themes and every screen, from phone to desktop.",
    colors: [
      { name: "Violet", value: "#7C3AED", usage: "Primary actions, progress" },
      { name: "Magenta", value: "#D946EF", usage: "Gradient partner for highlights" },
      { name: "Gold", value: "#F59E0B", usage: "Rewards, coins, achievements" },
      { name: "Night", value: "#0C0821", usage: "Dark theme background" },
      { name: "Lavender", value: "#F5F2FF", usage: "Light theme background" },
      { name: "Success", value: "#10B981", usage: "Correct answers" },
      { name: "Error", value: "#EF4444", usage: "Wrong answers, destructive actions" },
    ],
    type: {
      family: "Fredoka and Nunito",
      specimen: "fredoka",
      notes: "Fredoka for headings and numbers, Nunito for everything you read. Friendly at large sizes, legible at small ones.",
    },
    tokens: [
      { name: "--glass-bg", light: "rgba(0,0,0,.04)", dark: "rgba(255,255,255,.06)" },
      { name: "--glass-border", light: "rgba(0,0,0,.09)", dark: "rgba(255,255,255,.10)" },
      { name: "--text-hi", light: "ink 92%", dark: "white 92%" },
      { name: "--text-mid", light: "ink 70%", dark: "white 55%" },
    ],
    components: [
      { name: "Question card", states: ["Dealing", "Open", "Answered", "Flicked away"] },
      { name: "Answer option", states: ["Default", "Pressed", "Correct", "Wrong", "Disabled"] },
      { name: "Level tile", states: ["Current", "Unlocked", "Completed (1–3 stars)", "Locked"] },
      { name: "Timer bar", states: ["Calm", "Urgent", "Expired"] },
      { name: "Navigation", states: ["Bottom bar (mobile)", "Sidebar (desktop)", "More drawer"] },
      { name: "Rewards", states: ["Coin ring", "Achievement toast", "Level unlocked", "League badge"] },
    ],
    motion:
      "Twenty named animations share one ease-out curve, including question enter, answer feedback, points, character reveal and clue slide-in. The next card deals in as the last one flicks away. When a device asks for less motion, animations shrink to almost nothing.",
    motionIllustration: { caption: "Right, next card, wrong.", clip: feedback },
  },

  accessibility: {
    takeaway: "Aimed at WCAG 2.2 AA, then audited honestly for this case study.",
    done: [
      { title: "Targets you can actually hit", body: "Controls are at least 44×44px, and answer buttons at least 48px tall." },
      { title: "Readable in both themes", body: "The faint text an earlier audit found has been fixed: secondary text now measures at least 4.9:1." },
      { title: "Keyboard", body: "Visible focus rings, a skip link on the main screens and a logical tab order." },
      { title: "Screen readers", body: "Labelled buttons and live announcements for scores, coins and milestones. Form errors are announced." },
      { title: "Motion and sound", body: "Reduced-motion settings shorten animations and switch off solo confetti. Sound never auto-plays and can be turned off." },
    ],
    gaps: [
      { title: "Question screen landmarks", body: "The in-game screen has no main landmark, page heading or skip link, so keyboard and screen reader users can’t jump to the question. The fix: the same landmark, heading and skip link as the other screens." },
      { title: "Topic picker focus", body: "The topic picker doesn’t take keyboard focus or close with Escape. The fix: build it as a proper dialog." },
      { title: "Nested controls on the map", body: "The Daily Challenge and Who Am I? cards put a button inside a button, and the page has two main landmarks. The fix: make each card a single control and keep one landmark." },
      { title: "Multiplayer confetti", body: "Confetti at the end of a multiplayer game still plays for people who ask for less motion. The fix: use the same check as solo play." },
    ],
  },

  build: {
    takeaway: "AI writes the code fast. My job is deciding what’s right, and proving it.",
    intro:
      "Character Guess started as an AI-generated prototype in Lovable, then moved to Claude Code once we knew the game was worth building properly. I design in the browser, brief Claude in plain language, and treat everything it writes as a pull request from a fast, confident junior: useful, and wrong often enough that nothing ships unverified.",
    notes: {
      stack: "React, Vite and TypeScript, with Tailwind and Framer Motion, installable as a web app. Patrick built the backend on Hono and Postgres.",
      built: "The front end: every screen from the card deck to multiplayer rooms and leagues, the design system with both themes, and the sounds, made in code.",
      hard:
        "Players could see 5 lives when they had 1, because a timestamp never updated after a wrong answer. I reproduced it against a local database, made the server the only source of lives, and told the AI never to work them out on the screen.",
    },
    stats: [
      { value: "1,041", label: "commits in the live release (Nov 2026)" },
      { value: "686", label: "of them mine" },
      { value: "586", label: "co-authored with Claude" },
      { value: "56", label: "unit test files, plus Playwright E2E" },
    ],
    steps: [
      { title: "Prototype to learn", body: "An AI-generated prototype let us test the core loop at real game nights within days, before designing anything polished." },
      { title: "Brief like a designer", body: "Each prompt carries the user problem, the screen and state it lives in, the constraint that matters (mobile nav, dark mode, server-owned numbers) and how we’ll know it works. Bug briefs start from the player’s report, not my guess at the cause." },
      { title: "Components from the system", body: "New UI is built from the design tokens and existing components, never one-off colours. A project skill tells Claude the traps before it writes a line: the bottom-nav z-index, sheet heights on short phones, and never computing coins or lives on the client." },
      { title: "Reproduce, then fix", body: "Claude has to reproduce a bug before fixing it, find where it came from in git history, and explain the root cause in the commit. Most fix commits read like a short incident report." },
      { title: "Verify in the browser", body: "Passing type checks isn’t done. Changes are checked live in the browser, on the real flows, before they’re called finished." },
      { title: "Review and release", body: "Patrick reviews backend and infrastructure changes. Every push to the development branch runs type checks, lint, translation checks, unit tests and Playwright journeys before it deploys. Releases then move to beta and on to production." },
    ],
    setup: [
      {
        title: "Shared memory",
        items: [
          "A memory bank of context, decisions, patterns and session logs that every AI session reads first",
          "A rule that the memory bank is updated before any task counts as done",
          "A decision log recording why, not just what, so AI doesn’t undo deliberate choices",
        ],
      },
      {
        title: "Guardrails in code",
        items: [
          "Strict TypeScript on frontend and backend, checked in CI",
          "Unit tests for game logic and content claims, Playwright for real user journeys",
          "Translation checks that fail if Spanish or French is missing text (the language switcher is currently off)",
        ],
      },
      {
        title: "Safe releases",
        items: [
          "Separate development, beta and production environments with their own databases",
          "Idempotent, checksummed migrations that fail fast before a deploy",
          "Sentry error tracking and a GitHub release only after production is verified",
        ],
      },
    ],
    mistakes: [
      {
        title: "It advertised categories that don’t exist",
        wrong: "AI-written landing copy and search metadata promised History, Geography and Science. None were playable, and Science didn’t exist at all.",
        caught: "I audited every number and category claim on the page against live API data, line by line.",
        guardrail: "A test now fails CI if the search description names a category that isn’t live. It’s the snippet below.",
      },
      {
        title: "A ‘type safety’ fix broke host handover",
        wrong: "Claude added a uuid cast to a database call whose parameter is text. Every attempt to take over hosting a multiplayer room failed.",
        caught: "Testing a new sign-in gate locally returned an unexpected 422. Git history showed the earlier version had been right, so the fix restored it.",
      },
      {
        title: "Lives showed a full refill that never happened",
        wrong: "The new hearts system never updated its regeneration timestamp, so after one wrong answer players could see 5 lives when they had 1.",
        caught: "Reproduced it against a local Postgres database: dropping from 5 lives to 1 still displayed 5.",
        guardrail: "Lives are now server-authoritative, and the project skill tells AI never to compute them on the client.",
      },
      {
        title: "Code that type-checked but crashed",
        wrong: "A prop missing from a destructure crashed the landing page demo, and a share link scoped inside a callback crashed multiplayer rooms. Both passed the compiler.",
        caught: "Clicking through the real flows in the browser, which is why browser verification is a step, not a nice-to-have.",
      },
      {
        title: "Prototype leftovers in production",
        wrong: "The original Lovable heart favicon was still shipping, and its dev plugin bundled an old Tailwind that broke the build after an upgrade.",
        caught: "A WhatsApp link preview showed someone else’s logo, and the dev server failed with PostCSS errors.",
        guardrail: "Replaced the icons with real brand assets and removed the plugin.",
      },
      {
        title: "The AI’s memory went stale",
        wrong: "The memory bank fell 33 days and 60+ commits behind the code, so new sessions were working from an outdated picture of the product.",
        caught: "Checking the docs against git history turned up 60+ commits the memory bank knew nothing about.",
        guardrail: "Updating the memory bank is now part of the definition of done.",
      },
    ],
    snippet: {
      file: "src/lib/landingClaims.test.ts",
      language: "ts",
      code: "// Names that must never be advertised as available: the roadmap categories,\n// plus \"Science\", which the app doesn't have at all.\nconst NOT_PLAYABLE = [...categories.comingSoon.map((c) => c.label), 'Science'];\n\ndescribe('search-result metadata', () => {\n  const description = indexHtml.match(/name=\"description\"\\s+content=\"([^\"]*)\"/)?.[1] ?? '';\n  const structured = [...indexHtml.matchAll(/\"description\":\\s*\"([^\"]*)\"/g)].map((m) => m[1]);\n\n  it.each(NOT_PLAYABLE)('does not advertise %s, which is not playable', (name) => {\n    const re = new RegExp(`\\\\b${name}\\\\b`, 'i');\n    expect(description).not.toMatch(re);\n    for (const text of structured) expect(text).not.toMatch(re);\n  });\n});",
      caption:
        "Written after catching AI-generated marketing copy promising categories we hadn’t built. If anyone, human or AI, puts an unreleased category in the search description again, CI fails before it ships.",
    },
  },

  outcomes: {
    takeaway: "A real product, used by real people, built by a team of three.",
    items: [
      "Live at characterguess.com with 100+ beta players, grown entirely by word of mouth",
      "6 live topics, 450 characters, 3,000+ questions and 50 levels in each topic",
      "Installable as an app on phones, with updates that apply themselves",
      "A release pipeline with separate development, beta and production environments",
      "Consistently positive feedback from families, church groups and football fans",
    ],
  },

  testimonials: [],

  reflection: {
    takeaway: "What I’d tell myself on day one, and what comes next.",
    learned: [
      "Ship less, sooner. The feature freeze improved the product more than any feature we added.",
      "Start with tokens. The light-mode retrofit would have been free if semantic tokens existed from the first screen.",
      "AI makes building fast; decisions make it good. The written decision log mattered as much as the code.",
      "Audit your own work. The contrast gaps this case study first listed are fixed; checking it again found four new ones.",
    ],
    next: {
      title: "V2 is coming",
      body: "We’re rebuilding Character Guess as a platform: a new player app, an admin dashboard for content, a marketing site and a dedicated API, ready for real-time multiplayer at scale, classroom mode and many more categories.",
    },
  },
};
