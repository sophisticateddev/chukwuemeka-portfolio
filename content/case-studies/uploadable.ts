import type { CaseStudy } from "@/lib/case-study";
import { phone, wide } from "./uploadable-media";

// Sources: the owner's own account (Nov 2026), git history (first commit 26 Oct 2026; 80 commits and 135 logged
// decisions by 26 Nov), Cloudflare's server-side stats (24 Oct – 23 Nov 2026), the repo's CLAUDE.md and DECISIONS.md,
// and the live site (commit 62638fe, checked 1 Dec 2026). Every claim below was re-checked against them that day.
// Screens and recordings: a local copy of that commit with generated test statements ("Example Bank"), by
// scripts/clips/uploadable.
const img = (name: string) => `/images/work/uploadable/${name}.jpg`;

const fits = phone("fits", "Choosing Canada IRCC, which sets a 4 MB limit, adding two statements, checking the months, making the PDF and seeing that it fits at 3.25 MB with the checks for IRCC");
const months = phone("months", "Adding four statements with different file names, which are sorted by month, with April shown as missing, then adding April so every month from February to June is there");
const fix = phone("fix", "Adding a statement locked with a password, typing the password, and getting a PDF with no password that fits the limit");
const client = phone("adviser-client", "A client's phone: opening their adviser's link, adding a statement and a passport, ticking that they know who the link is from, and sending the files locked", "Client");
const inbox = phone("adviser-inbox", "The adviser's phone: an empty inbox, then the client's files arriving, and the message opening with a checklist of what was sent and what is missing", "Adviser");
const theme = phone("theme", "The same documents screen switching from light to dark and back with the device's own setting");
const hero = wide("hero", "The app on a wide window: choosing Canada IRCC, adding two statements, checking the months, making the PDF and seeing that it fits the 4 MB limit");
const heroPhone = phone("hero-phone", "On a phone: opening Combine bank statements from the home page, choosing two statements, and getting one PDF that fits the 4 MB limit");
const compare = phone("compare", "Typing a 0.5 MB limit and choosing a statement, which comes out in black and white and says so, then opening it and comparing the first page before and after");
const split = phone("split", "Typing a 0.1 MB limit that is too small even for black and white, being offered to split the file into parts, and getting two parts that each fit");
const desktop = wide("desktop", "The documents screen on a wide window: statements in a sidebar, the pages of one in the main area, and a page taken out so the count drops from 12 pages to 11");

export const uploadable: CaseStudy = {
  quickLook: {
    headline: "Fits the limit. Stays on your device.",
    lede: "Your files leave it only if you choose to send them, locked, to your adviser.",
    role: "My own product. I designed it end to end and built it with Claude Code.",
    keyDecision: 3,
    playable: { game: "fit", note: "Real compression results from Uploadable on a made-up statement, measured in Chrome. Nothing is uploaded here." },
    clipsNote: "Recorded from the app with made-up statements from an “Example Bank”.",
    groups: [
      {
        title: "Get it accepted",
        layout: "ways",
        scenes: [
          { title: "Fits the limit", caption: "Choose where it’s going, and the limit is set.", media: [fits] },
          { title: "Every month, in order", caption: "Messy file names, sorted. A missing month shows before anyone else sees it.", media: [months] },
          { title: "Fix a rejected PDF", caption: "A locked statement, unlocked on your device.", media: [fix] },
        ],
      },
      {
        title: "Your choice to send",
        layout: "ways",
        scenes: [
          {
            title: "Send to my adviser",
            caption: "Optional. Files are locked on the client’s phone, so only the adviser’s key opens them.",
            media: [client, inbox],
          },
        ],
      },
      {
        title: "One system, every screen",
        layout: "system",
        scenes: [
          { title: "Light and dark", caption: "Both follow the device’s own setting.", media: [theme] },
          { title: "Phone to desktop", caption: "On a wide window, the documents become two panes.", media: [desktop] },
        ],
      },
    ],
    proof: {
      results: [
        { value: "2,200+", label: "visitors, 24 Oct to 23 Nov 2026" },
        { value: "9", label: "tools, from combining to fixing a PDF" },
        { value: "7", label: "destinations with their limits built in" },
        { value: "< 1 day", label: "from the app’s first commit to live" },
      ],
      facts: [
        { label: "I designed", value: "The product, every screen and the design system." },
        { label: "I built with AI", value: "The app and its PDF engine, using Claude Code." },
        { label: "With", value: "Just me. It’s my own product." },
      ],
    },
  },
  headline: "Fits the limit. Stays on your device.",
  status: "Live",
  liveUrl: "https://uploadablepdf.com",
  roles: ["My own product", "Designed end to end", "Built with AI (Claude Code)", "Shipped to production"],
  summary: {
    problem:
      "Official application portals cap file sizes. To upload my documents I had to combine files, remove pages and get each one under a limit I chose, and no single tool did all three.",
    did:
      "I designed and built Uploadable with Claude Code: combine, trim, fix and compress statements and documents for a specific portal, all on the person’s own device.",
    result:
      "Live less than a day after the app’s first commit, with 2,200+ visitors between 24 October and 23 November 2026. Files stay on the device, unless a client chooses to send them, locked, to their adviser.",
  },
  metrics: [
    { value: "2,200+", label: "visitors, 24 Oct to 23 Nov 2026" },
    { value: "< 1 day", label: "from the app’s first commit to the live site" },
    { value: "9", label: "tools, from combining statements to fixing a PDF" },
    { value: "7", label: "destinations with their upload limits built in" },
  ],
  hero: { clip: hero, phoneClip: heroPhone },
  clipsNote: "Recorded from the app with made-up statements from an “Example Bank”.",
  meta: [
    { label: "Role", value: "Founder · design and front-end (with AI)" },
    { label: "Team", value: "Just me" },
    { label: "Timeline", value: "A bank statement binder first, then the app: first commit 26 Oct 2026, live the next morning" },
    { label: "Platform", value: "Web, on phone and desktop, with nothing to install" },
  ],

  origin: {
    takeaway: "It started at an upload screen that wouldn’t take my documents.",
    body: [
      "I needed to upload documents for an official application, and the website had a size limit. I had to put files together, take out some pages and make the result small enough for a limit I chose myself. I couldn’t find one tool that did all three.",
      "I was using iLovePDF. It’s a great platform, just not for this. It compressed as far as it could, but I couldn’t set a limit. So I started by building a bank statement binder for myself, then grew it into Uploadable for everyone else stuck at the same upload screen. It does the work on your own device, so your bank statements and documents are never sent to anyone, me included, unless you choose to send them, locked, to your adviser.",
    ],
  },

  flows: {
    takeaway: "Six moments, as the app plays today.",
    items: [
      {
        title: "Fits the limit",
        what: "Choose where the documents are going, add them and make the PDF. The limit is set for you, and the result says whether it fits.",
        why: "People shouldn’t have to look up a limit, or guess whether a file will pass.",
        media: [fits],
      },
      {
        title: "Every month, in order",
        what: "Statements with different file names are put in month order. A missing month shows on the month grid, and adding it fills the gap.",
        why: "A missing month can sink an application, so it should show before a reviewer sees it.",
        media: [months],
      },
      {
        title: "Fix a rejected PDF",
        what: "Add a statement locked with a password and type the password once. You get a copy with no password that still fits. The app says that the bank’s digital signature isn’t kept.",
        why: "Portals refuse passwords, and the error message rarely says why. The password is used on the device and never kept.",
        media: [fix],
      },
      {
        title: "When it won’t fit, split",
        what: "Ask for a limit too small even for black and white and the app offers to split the file into parts that each fit.",
        why: "A person has to read the pages. Splitting keeps every page easy to read, where squeezing further would blur them.",
        media: [split],
      },
      {
        title: "Send to my adviser",
        what: "An adviser makes a link and an inbox once. A client opens the link, adds their files, ticks that they know who it’s from and sends. The files are locked on the client’s phone, and the adviser opens them from their own inbox.",
        why: "The adviser gets documents complete and ready to upload. The one time a file leaves the device, it can’t be read on the way: only the adviser’s key opens it.",
        media: [client, inbox],
      },
      {
        title: "Light and dark",
        what: "The same screens follow the device’s own light or dark setting.",
        why: "It follows the device by default, so the app matches the phone it’s on.",
        media: [theme],
      },
    ],
  },

  context: {
    takeaway: "The job isn’t “compress a PDF”. It’s “get this application accepted”.",
    body: [
      "Immigration, mortgage and rental portals each have their own rules: a size limit per file, accepted file types, no passwords, no form fields, and sometimes rules about file names. People arrive with a year of bank statements, a reference letter and phone photos of their passport, and a deadline.",
      "General PDF tools tend to treat each of those as a separate job, and many upload your files to their servers to do it. The one I used compressed as far as it could, but I couldn’t set a limit.",
    ],
    constraints: [
      "Bank statements and passports are some of the most private files people own",
      "The result has to stay readable to the person reviewing the application",
      "Many people do this on a phone",
      "Never change an amount or a word on a statement",
    ],
  },

  insights: {
    takeaway: "What makes an upload fail is rarely the one thing a PDF tool fixes.",
    items: [
      {
        title: "The limit is set by the destination",
        body: "4 MB for Canada’s IRCC account, 5 MB for Australia’s ImmiAccount, 2 MB for the US National Visa Center. People shouldn’t have to look it up, and shouldn’t be squeezed further than they need.",
      },
      {
        title: "A missing month can sink an application",
        body: "Statements arrive with names like “stmt-202212.pdf” and “eStatement Sep 2022”. Putting them in date order, and showing a gap before a reviewer does, matters as much as the file size.",
      },
      {
        title: "Rejections are often about the file, not the size",
        body: "Bank statements often come with a password, and forms with boxes to fill in. Portals refuse both, and the error message rarely says why.",
      },
      {
        title: "People need to trust it with their statements",
        body: "Saying “we don’t keep your files” isn’t enough. The promise has to be something they can check for themselves.",
      },
    ],
  },

  decisions: {
    takeaway: "The decisions behind the product, each one in service of an accepted upload.",
    items: [
      {
        title: "Everything happens on your device",
        context: "Popular PDF tools, including the one I’d been using, send your files to their servers to process them.",
        options: ["Process on a server", "Process in the browser"],
        choice:
          "The whole engine runs in the browser. Combining, trimming, fixing and compressing never send a document anywhere, nothing third-party loads at runtime, and only preferences like the last destination are remembered.",
        why: "It’s the only promise people can verify: once the app has opened, turn off Wi‑Fi and mobile data, and adding files and saving still work.",
        tradeoff: "The app tracks nothing. I even switched off Cloudflare’s own analytics script, and the production tests fail if it comes back.",
      },
      {
        title: "Sending to an adviser is a choice, locked first",
        context: "An adviser’s link already told a client what to gather. The next step was letting them send it, which is the one time a file leaves the device.",
        choice:
          "It’s opt-in for each link, and the client ticks that they know who made it. Every file and its description is locked on their device with a key only the adviser holds, using the browser’s built-in cryptography. The server keeps only the locked bytes and deletes them after 14 days.",
        why: "It keeps the exception as small as it can be: something people can see and choose, not a quiet change to the promise.",
        tradeoff:
          "There’s a server now. If an adviser loses their key, nobody can open the files, not even me. The adviser’s name in a link isn’t checked, so the client is told to send only to someone they know. It’s free for now.",
      },
      {
        title: "Fit the limit you choose, not the smallest file possible",
        context: "Squeezing a statement as small as possible can make it hard to read, which defeats the point of sending it.",
        choice:
          "Files that already fit are kept exactly as they are. If not, pictures are made smaller first, then pages become sharp black and white. Pages aren’t rebuilt below 200 dpi on their own: if it still doesn’t fit, the app offers to split the file into parts, and only blurs further if you choose “Make it smaller”.",
        why: "The goal is the most readable file that fits, because a person has to read it.",
        tradeoff: "Black and white removes colour, so the result screen says so in plain words and lets you compare it with the original before saving.",
        illustration: {
          caption: "A 0.5 MB limit: the result says it’s black and white, and “Compare” shows the page before and after.",
          clip: compare,
        },
      },
      {
        title: "Choose where it’s going, and the rules come with it",
        context: "Every portal has different rules, and most people don’t know them.",
        choice:
          "Pick a destination, such as Canada IRCC, UK visa or a mortgage, and the limit is set for you. Each file is checked against that destination’s rules: size, type, password and form fields, and file names where the portal limits them. Each rule links to its source.",
        why: "It turns “will this be accepted?” into a list of ticks.",
        tradeoff: "The rules need sources and upkeep. Where no official page states a rule, the source is a practitioner guide, and it says so.",
      },
      {
        title: "One clear verdict as the result",
        context: "After a long build, people need to know one thing: will it upload?",
        choice:
          "The result screen leads with a large verdict, “Fits the 4 MB limit”, next to the first page of the file, then the checks. It’s the one bold moment in an otherwise quiet interface.",
        why: "Everything else is in service of that answer.",
      },
      {
        title: "Never edit what’s on a statement",
        context: "A tool that can change amounts could be used to fake a document.",
        choice: "Uploadable can put files in order, remove whole pages and make files smaller. It can never edit text or amounts.",
        why: "It keeps the tool honest, and it’s a promise people and reviewers can rely on.",
      },
    ],
  },

  evolution: {
    takeaway: "From the first commit to a live product in under a day, then shaped by real phones and reviews.",
    items: [
      {
        date: "26 Oct 2026",
        title: "Plan, engine, app and landing pages",
        body: "Starting from my one-file bank statement binder, I wrote a plan and a decision log and built a design system, moved the PDF engine into a background worker with tests proving it matches the binder, then built the three-step app and fast landing pages for each destination.",
      },
      {
        date: "27 Oct 2026",
        title: "Live at uploadablepdf.com",
        body: "Security headers and automated checks, then the live domain the next morning. The same day: drag to reorder, and a home page that leads with the tools.",
      },
      {
        date: "28 Oct 2026",
        title: "Fixing what real iPhones found",
        body: "Photo packs failed on some iPhones. The cause was Safari loading the engine twice.",
      },
      {
        date: "Late Oct 2026",
        title: "More tools",
        body: "Split a PDF, Highlight lines and Merge PDFs and compress, and asking what each file is instead of assuming every PDF is a bank statement.",
      },
      {
        date: "Nov 2026",
        title: "Review rounds",
        body: "A better phone layout and Undo, official sources cited for each limit, sharper compression, and a password taken off a locked statement without turning its pages into pictures.",
      },
      {
        date: "24–25 Nov 2026",
        title: "Send to my adviser",
        body: "Setup links grew into a document collector: an adviser makes a link and an inbox, and a client can send their files, locked on their own device. It’s optional and free for now.",
      },
      {
        date: "25–26 Nov 2026",
        title: "Pages for people, and for search",
        body: "An advisers page, flat line-art illustrations, and a guide of its own on each destination page, so none reads as a near-copy of another.",
      },
    ],
  },

  web: {
    takeaway: "A calm, Apple-like interface, where the only bold moment is the verdict.",
    intro:
      "Screens below use generated test statements from a made-up “Example Bank”, never anyone’s real documents.",
    illustration: {
      caption: "On a wide window, the documents become two panes: statements on the left, the pages of one on the right.",
      clip: desktop,
    },
    shots: [
      { src: img("home-desktop"), alt: "Uploadable home page: Make your documents small enough to upload, with nine tools", caption: "The home page leads with the tools, each with its result in plain words." },
      { src: img("documents-dark"), alt: "Uploadable documents screen in dark mode: nine statements in month order, with May 2024 shown as missing", caption: "Statements sorted by month, with a coverage grid that shows any gap." },
      { src: img("advisers-desktop"), alt: "The advisers page: Stop chasing clients for documents, with the client’s own screen beside the heading", caption: "A page for advisers, with the client’s own screen beside the heading." },
    ],
  },

  mobile: {
    takeaway: "Many people do this on a phone, so each step is one screen.",
    shots: [
      { src: img("home-mobile"), alt: "Uploadable home page on a phone, listing the tools", caption: "Tools first, each one screen." },
      { src: img("app-start-mobile"), alt: "Choosing a destination: Canada IRCC, 4 MB per file", caption: "Choose where it’s going, and the limit is set." },
      { src: img("export-light"), alt: "The result screen: fits the 4 MB limit at 3.25 MB, with checks for IRCC", caption: "One verdict, then the checks." },
      { src: img("ircc-mobile-dark"), alt: "The Canada IRCC landing page in dark mode", caption: "A page for each destination, in light and dark." },
    ],
  },

  accessibility: {
    takeaway: "Clear for anyone, under pressure, on any device.",
    done: [
      { title: "Plain words", body: "The interface says “upload limit” and “bank statements”, never internal terms like “rasterise”." },
      { title: "Numbers that don’t jump", body: "Sizes use fixed-width figures, so a changing number never shifts the layout." },
      { title: "Big targets", body: "Buttons, fields and tabs on the main steps are at least 44 × 44 px." },
      { title: "Reordering without a mouse", body: "Documents and pages can be dragged, held and dragged on touch, or moved with Alt and an arrow key." },
      { title: "Fast landing pages", body: "They ship no JavaScript beyond the theme switch, and are checked to score 95 or more on Lighthouse on phone and desktop." },
    ],
    gaps: [
      {
        title: "Two small help buttons",
        body: "On the adviser’s link maker, two “?” buttons measure 24 × 24 px on a phone (measured 1 Dec 2026). Fix: keep the icon, and grow the touch area to 44 × 44 px.",
      },
    ],
  },

  build: {
    takeaway: "Built with Claude Code, with tests that hold the AI to my prototype and the privacy promise.",
    intro: "I worked in phases: plan, build, verify, review. Each phase had to pass its checks before the next began.",
    notes: {
      stack: "Astro and React in TypeScript, with pdf-lib and pdf.js running in a Web Worker, hosted on Cloudflare.",
      built: "All of it: the landing pages, the three-step app, the PDF engine, the design system, and the tests that hold it to the privacy promise.",
      hard:
        "Photos and combined files failed on some iPhones. Safari was quietly starting a second, empty copy of the PDF engine, and that copy answered first; Chrome never showed it. I reproduced it in WebKit, made the engine start only once, and added a build check so it can’t come back.",
    },
    stats: [
      { value: "80", label: "commits in the first month, to 26 Nov 2026" },
      { value: "135", label: "decisions logged, each with its reason" },
    ],
    steps: [
      { title: "Plan each phase first", body: "A written plan with acceptance criteria, approved before any code, and a decision log with a reason for every choice." },
      { title: "Port the behaviour, then prove it", body: "The engine was copied from my own bank statement binder, then checked against it on a set of generated statements for both file size and readability." },
      {
        title: "Make the privacy promise testable",
        body: "The build fails if any third-party address appears in the site, and the live tests fail if an analytics script is injected. For the adviser send, a test proves that what reaches the server holds no text, file name or PDF header.",
      },
      { title: "Review before shipping", body: "Each phase ended with a code review, with every finding either fixed or recorded with a reason." },
    ],
  },

  outcomes: {
    takeaway: "A tool I needed, now visited by thousands of people facing the same screen.",
    items: [
      "Live at uploadablepdf.com, free, with no account and nothing to install",
      "2,200+ visitors from 24 October to 23 November 2026, from Cloudflare’s server-side stats",
      "Nine tools, from combining statements to fixing a rejected PDF",
      "Built-in limits and checks for Canada, Australia, the UK, the US, Schengen visas, and mortgage or rental applications",
      "Nothing leaves the person’s device unless they choose to send it, locked, to their adviser",
    ],
  },

  reflection: {
    takeaway: "The best products I’ve built started with a problem I had myself.",
    learned: [
      "Being the first user made every decision faster: I knew exactly what a rejected upload feels like.",
      "A privacy promise is only worth making if people can check it, and if tests stop it being broken.",
      "Building with AI went fastest when my own working prototype and written decisions set the standard to meet.",
    ],
  },
};
