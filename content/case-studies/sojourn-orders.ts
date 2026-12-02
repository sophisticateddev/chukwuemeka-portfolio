import type { CaseStudy } from "@/lib/case-study";
import { phone, wide } from "./sojourn-orders-media";

// Screens are from a local copy of the app with demo data (people, sites, suppliers and amounts are made up).
// Sources: the project's docs/PRODUCT.md, docs/DECISIONS.md (108 entries) and docs/DESIGN-SYSTEM.md at the live commit
// 822bf94 (15 Nov 2026, 206 commits), and a running copy of it. Every claim below was re-checked against them on
// 2 Dec 2026. Live figures (11 people, £3,580 of orders) were given by the owner of this site on 2026-11-23, and the
// go-live date (16 Nov 2026) on 2026-12-02: update before reuse.
// Keep out: the owner's name, running costs, account details, handover terms, and the Clock-in app (not public yet).
const img = (name: string) => `/images/work/sojourn-orders/${name}.jpg`;

// Recordings: a copy of the live commit (822bf94) with the app's own made-up people, sites and orders, by
// scripts/clips/sojourn-orders. The seeded admin is renamed "Sam". The Reports history is made up and kept below
// the real total.
const newOrder = phone("new-order", "Dave, on site, opens New order, taps a recent order of cement to fill the item, cost, delivery, site and supplier, chooses Materials for what it's for, and sends it. The order shows its PO number and that it's waiting for Sam or Mark");
const offline = phone("offline", "With the order filled in, the phone loses its signal and says new orders will send when it's back. Dave sends anyway: Saved on your phone. The signal returns, the app says the offline order was sent, and Home lists it as pending");
const pairStaff = phone("pair-staff", "Site staff's phone: Dave sends an order of timber for £285, which waits for Sam or Mark, then turns Approved with Go ahead and order it", "Site staff");
const pairApprover = phone("pair-approver", "Approver's phone: Mark's Approvals list, where Dave's timber order arrives. Mark swipes it right, it's approved, and the list goes back to three waiting", "Approver");
const deliveries = phone("deliveries", "Deliveries: an overdue digger hire and today's cement. Dave taps Arrived on the cement and the app asks for the receipt when they can");
const reports = phone("reports", "Reports for the admin: this month's approved spend and orders, then this year, with spend by month, where orders are and spend by site");
const theme = phone("theme", "Home switching from light to dark and back with the phone's own setting. Dark mode is built on Sojourn's navy");
const approve = phone("approve", "Mark's Approvals with three orders waiting. He swipes the copper pipe right: the card turns green with Approve, goes, and Approved £186 for Priya offers Undo. Then two are waiting");
const reject = phone("reject", "Mark swipes the emulsion order left. It springs back while a sheet asks why, with reasons to pick from. He picks Get another quote and rejects it: they've been told why");
const form = phone("form", "A filled-in order. Further down, Add if you like holds priority, a photo of the quote and a note. Dave adds a note for the approver");
const route = phone("route", "As Dave types a cost, New order says what will happen: £40 is approved straight away, £420 goes to Sam or Mark, and £3,000 goes to Sam, the only one whose limit covers it");
const lock = phone("lock", "Mark comes back to the app after a while away. It asks for his 4-digit PIN, then opens on Approvals");
const desktop = wide("desktop", "On a wide window the bottom bar becomes a sidebar. The admin approves the copper pipe with its button, then opens Deliveries, where it's due tomorrow, and the Approvals count drops to 2");

export const sojournOrders: CaseStudy = {
  quickLook: {
    headline: "No more surprises on the invoice.",
    lede: "Sojourn’s purchase-order app: staff ask from the site, approvers decide with a swipe.",
    role: "Client project. I designed it end to end and built it with Claude Code.",
    keyDecision: 2,
    playable: {
      game: "approve",
      note: "A small rebuild of the app’s Approvals screen, with made-up orders and example limits. Nothing is sent anywhere.",
    },
    clipsNote: "Recorded from a copy of the app with made-up people, sites and orders.",
    groups: [
      {
        title: "Quicker than just buying it",
        layout: "ways",
        scenes: [
          { title: "Ask from site", caption: "A recent order fills the form. Say what it’s for, and send.", media: [newOrder] },
          { title: "No signal", caption: "Saved on the phone, and sent by itself when the signal’s back.", media: [offline] },
        ],
      },
      {
        title: "Decide on the move",
        layout: "ways",
        scenes: [
          {
            title: "Ask and approve",
            caption: "Sent from site, swiped right on the move, approved on both phones.",
            media: [pairStaff, pairApprover],
          },
        ],
      },
      {
        title: "Track it to the invoice",
        layout: "return",
        scenes: [
          { title: "Deliveries", caption: "Overdue first. One tap when it arrives.", media: [deliveries] },
          { title: "Reports", caption: "Spend by month and site, for the owner.", media: [reports] },
        ],
      },
      {
        title: "One system, every screen",
        layout: "system",
        scenes: [
          { title: "Light and dark", caption: "Dark mode is built on Sojourn’s navy, and follows the phone.", media: [theme] },
          { title: "Phone to desktop", caption: "On a wide screen, the bottom bar becomes a sidebar.", media: [desktop] },
        ],
      },
    ],
    proof: {
      results: [
        { value: "11", label: "people use it: 7 staff, 3 authorizers, 1 admin (23 Nov 2026)" },
        { value: "£3,580", label: "of orders processed, to 23 Nov 2026" },
        { value: "16 Nov", label: "2026: live for all of Sojourn’s staff" },
        { value: "1 tap", label: "or a swipe to approve" },
      ],
      facts: [
        { label: "I designed", value: "The product, every screen and the design system, from Sojourn’s own brand." },
        { label: "I built with AI", value: "The app, its approval rules in the database and the go-live setup, using Claude Code." },
        { label: "With", value: "Sojourn’s owner, who set the rules and shaped it through real use." },
      ],
    },
  },
  headline: "No more surprises on the invoice.",
  status: "Live",
  liveUrl: "https://orders.sojournapps.co.uk",
  liveLabel: "Visit Sojourn Orders",
  roles: ["Client project", "Designed end to end", "Built with AI (Claude Code)", "Shipped to production"],
  summary: {
    problem:
      "Staff at Sojourn, a UK building firm, bought materials without approval, and the owner found out when the invoice arrived. The approved route was slower than just buying.",
    did:
      "I designed and built a phone app for purchase orders: raise an order in a few answers, approve with one tap or a swipe, and track what’s on its way. I built it with Claude Code, from the first sketch to the live app.",
    result:
      "Live since 16 November 2026, with all of Sojourn’s staff on it: 7 staff, 3 authorizers and 1 admin. It had processed £3,580 of orders by 23 November.",
  },
  metrics: [
    { value: "11", label: "people use it: 7 staff, 3 authorizers and 1 admin (23 Nov 2026)" },
    { value: "£3,580", label: "of orders processed, to 23 Nov 2026" },
    { value: "16 Nov", label: "2026: live for all of Sojourn’s staff" },
    { value: "1 tap", label: "or a swipe to approve, from the Approvals list" },
  ],
  hero: { clip: desktop, phoneClip: approve },
  clipsNote: "Recorded from a copy of the app with made-up people, sites and orders.",
  meta: [
    { label: "Client", value: "Sojourn Limited, a UK building firm" },
    { label: "Role", value: "Product designer and builder (with AI)" },
    { label: "Team", value: "Me, working directly with the owner" },
    { label: "Timeline", value: "Oct 2026 – present; live since 16 Nov 2026" },
    { label: "Platform", value: "Installable web app (PWA) for phones and desktop" },
  ],

  context: {
    takeaway: "Staff weren’t ignoring the process. The process ignored where they work.",
    body: [
      "Sojourn’s people are on building sites. They need materials today, they’re wearing gloves, the sun is on the screen and the signal comes and goes. A long form, or a phone call to chase a manager, loses to just buying what they need.",
      "So the owner kept finding out about spending when the invoice landed, with no record of who asked, why, or who said yes. The brief I set myself was simple: make the approved path the easiest path. If raising an order isn’t quicker than a text message, people won’t use it.",
    ],
    constraints: [
      "Site staff rarely open an app and won’t remember a password",
      "Gloves, sunlight and patchy 4G on site",
      "Approvers decide on the move, often between calls or while driving",
      "Business rules about money had to hold even if the app were bypassed",
    ],
  },

  flows: {
    takeaway: "Five moments, as the app works today.",
    items: [
      {
        title: "Ask from site",
        what: "Tap a recent order and the item, cost, delivery, site and supplier fill in. Say what it’s for and send. The order gets its PO number and says who it’s waiting for.",
        why: "Most orders repeat last week’s. Retyping is what office and site staff hated most.",
        media: [newOrder],
      },
      {
        title: "Ask and approve",
        what: "The order arrives on the approver’s phone while they’re out. A swipe right approves it, and the person who asked sees it turn Approved with what to do next.",
        why: "The approved route has to be quicker than buying it anyway, on both ends.",
        media: [pairStaff, pairApprover],
      },
      {
        title: "Deliveries",
        what: "Approved orders still to arrive or be collected, overdue first. One tap marks one as arrived, and the app asks for the receipt when there’s time.",
        why: "The trail doesn’t stop at the approval: the owner needs to know what came, and what it cost.",
        media: [deliveries],
      },
      {
        title: "Reports",
        what: "Approved spend and orders for any period, then spend by month, where orders are, and spend by site.",
        why: "The owner wanted a trail, not a chase. Weekly and monthly summaries also arrive by email.",
        media: [reports],
      },
      {
        title: "Light and dark",
        what: "Every screen follows the phone’s own light or dark setting. Dark mode is built on Sojourn’s navy.",
        why: "Bright sun on site, a dark cab at 6am: the app matches the phone it’s on.",
        media: [theme],
      },
    ],
  },

  team: {
    takeaway: "A small project with one designer and builder, shaped every week by the person paying the invoices.",
    members: [
      {
        name: "Chukwuemeka Iheonye",
        role: "Product designer and builder",
        owned:
          "Working out the needs with the owner, the design system, every screen and flow, the build with Claude Code, testing, security and the go-live setup.",
        me: true,
      },
      {
        name: "Sojourn’s owner",
        role: "Client and admin",
        owned: "Approval rules and limits, feedback from real use, and the final say on choices like the app lock and sign-in.",
      },
    ],
  },

  insights: {
    takeaway: "Four kinds of people use the app, and each needed something different from it.",
    items: [
      {
        title: "Site staff want to get back to work",
        body: "They fear forms and being told off. The fastest way to win them over is to ask for less: what, roughly how much, delivery or collection, and when.",
      },
      {
        title: "Office staff order the same things again",
        body: "Retyping last week’s order is what they hate most. “Order again” fills in the item, cost, site and supplier with one tap.",
      },
      {
        title: "Approvers decide in seconds, but need context",
        body: "They’re busy and often driving. The card has to say who, what, how much, for which site and by when, so they can decide without opening anything.",
      },
      {
        title: "The owner wants a trail, not a chase",
        body: "Spend by site and person, who approved what, and a weekly summary in the inbox, without having to open the app.",
      },
    ],
  },

  decisions: {
    takeaway: "Every decision was judged by one question: is this quicker than a text message?",
    items: [
      {
        title: "Four questions, then “Add if you like”",
        context:
          "The first New order screen showed eight boxes once you opened More details. The owner called it messy and intimidating.",
        options: ["One long form", "A multi-step wizard", "Four required answers, with everything else tucked away"],
        choice:
          "What do you need, rough cost, delivery or collection, and when. Everything else sits in an “Add if you like” list, each row showing its value and opening a sheet. Before go-live, the owner made “What’s it for?” required too, and Sojourn also requires the site and the supplier, which are switches in Settings, so every order can be tracked.",
        why: "Four answers kept the form quick to learn. The three extra ones give the owner a trail by site, supplier and kind of spend. “Snap a photo” of the quote is often quicker than typing the details, so it sits in the list.",
        tradeoff: "Seven answers is more than four, so “Order again” fills most of them from a recent order in one tap, and a supplier’s account is asked about once, for everyone.",
        illustration: {
          caption: "“Add if you like” holds priority, a photo of the quote and a note, each in its own sheet.",
          clip: form,
        },
      },
      {
        title: "Approval rules by amount, not a fixed chain",
        context: "Small orders shouldn’t wait for anyone, and big ones shouldn’t rest on one person’s say-so.",
        options: ["Any single approver", "A fixed sequence of approvers", "Rules by amount"],
        choice:
          "Orders under a threshold are approved straight away. Above it, any approver whose limit covers the amount can approve, and the largest orders need two approvals. An admin’s own orders wait in their own Approvals, and only they can decide them. The admin can change the amounts in Settings.",
        why: "Most orders are small and routine, so most never wait. The rules live in the database, so they hold even if someone works around the app.",
        tradeoff: "More rules to explain, so New order says what will happen as you type the cost, and every order says who it’s waiting for, such as “Waiting for Sam or Mark”.",
        illustration: {
          caption: "As the cost changes, New order says who will approve it, or that it’s approved straight away.",
          clip: route,
        },
      },
      {
        title: "Sign in with a text code, then a PIN only where money moves",
        context: "Site staff rarely check email and hate passwords. But an approver’s phone can approve spending.",
        choice:
          "Staff sign in once with a code sent to their phone. Approvers and admins also set a 4-digit PIN, with Face ID or a fingerprint as an option, and the app locks after 30 minutes away. Site staff can turn the lock on, but never have to.",
        why: "The lock protects against a borrowed phone without slowing down the people who only raise orders. The owner chose this over locking everyone, every time.",
        tradeoff: "Two sign-in moments for approvers, so the PIN screen always has a clear way back.",
        illustration: { caption: "Back after a while away: the approver’s PIN, then straight to Approvals.", clip: lock },
      },
      {
        title: "Swipe right to approve, left to reject",
        context: "Approvers decide between calls. Aiming for a button on a moving phone is slow.",
        choice:
          "Swipe right on a card to approve. The owner then asked for swipe left to reject, to match. Cards follow the finger and show when letting go will act, and Approve and Reject buttons stay on every card for anyone who doesn’t swipe.",
        why: "It’s the quickest gesture on a phone, and the buttons keep it accessible.",
        tradeoff: "This is money, so the motion stays subtle rather than playful. Rejecting can’t be undone, so a left swipe asks why first, while an approval can be undone for a few seconds.",
        illustration: { caption: "A left swipe: the card springs back while a sheet asks why, with reasons to pick from.", clip: reject },
      },
      {
        title: "No signal is normal, not an error",
        context: "On site, the connection drops in the middle of an order.",
        choice:
          "Drafts save on the phone as you type. An order sent without signal says “Saved on your phone”, and sends itself when the connection is back.",
        why: "Nothing typed on site is ever lost, so nobody gives up and buys it anyway.",
        tradeoff: "The app had to stop reloading itself after updates, because a reload wiped what people had typed. It now waits for a tap on “Update ready”.",
        illustration: { caption: "No signal: saved on the phone, then sent by itself when the signal is back.", clip: offline },
      },
      {
        title: "Alerts on the phone first, email only as a fallback",
        context: "At first every order emailed each approver, then the person who asked at every step. That was noisy, and it would soon have outgrown the email service’s free allowance.",
        choice:
          "An alert goes to the phone. It’s emailed only when the phone can’t get it: notifications off, no phone set up, or a failed push. One 7am email says what needs each person that day, and only when something does. An admin can switch either channel off for everyone.",
        why: "The people who act on alerts carry their phones. Email stays as the safety net, so nothing is missed.",
        tradeoff: "Someone who turns notifications off gets more email, so each person still has their own switches in More.",
      },
    ],
  },

  evolution: {
    takeaway: "Built in weeks, then reshaped by the owner’s feedback once it was in their hands.",
    items: [
      {
        date: "Oct 2026",
        title: "Brief, brand and approval engine",
        body: "The product brief, a design system sampled from Sojourn’s website and logo, and the approval rules written as database functions.",
      },
      {
        date: "Oct 2026",
        title: "Every screen, alerts and the app lock",
        body: "Sign-in, Home, New order, Approvals, Deliveries and Admin. Then push, email and a 7am summary, first-time tips and the PIN lock.",
      },
      {
        date: "Oct 2026",
        title: "The owner’s feedback",
        body: "New order became four questions. Cards were redesigned so each kind of fact looks different, swipes were added, and every screen was checked against Apple’s design guidelines for iPhone.",
      },
      {
        date: "Oct 2026",
        title: "Security and speed",
        body: "An end-to-end security review, and a rework so the phone answers first and the network second.",
      },
      {
        date: "4–6 Nov 2026",
        title: "Ready for real people",
        body: "A final security check before anyone used it, weekly and monthly summary emails for the owner, and a move to Cloudflare at orders.sojournapps.co.uk.",
      },
      {
        date: "11–15 Nov 2026",
        title: "Tracking every order",
        body: "Every order now says what it’s for, the supplier can be made required like the site, and a supplier’s account is asked about once, for everyone. Alerts go to the phone first, the PO number sits at the top of every order, and admins can undo an order’s latest step.",
      },
      {
        date: "16 Nov 2026",
        title: "Live",
        body: "Live at orders.sojournapps.co.uk. All of Sojourn’s staff now use it.",
      },
    ],
  },

  mobile: {
    takeaway: "Built for one thumb, gloves and bright sunlight.",
    intro:
      "One main action per screen, in the thumb zone. Every order shows what happens next. Screens below use demo data: the people, sites, suppliers and amounts are made up.",
    shots: [
      { src: img("signin"), alt: "Sign-in: your mobile number, and a button to text a code. No password", caption: "Sign in with a code by text. No password." },
      { src: img("tips"), alt: "First-time tips sheet: Order in under 30 seconds, with a small preview of the order form", caption: "Three short tips the first time someone signs in." },
      { src: img("home"), alt: "Home: Your orders, with status pills, what happens next and a New order button", caption: "Home leads with what happens next." },
      { src: img("new-empty"), alt: "New order: what you need, what it’s for and the cost, with recent orders to order again", caption: "Recent orders one tap away." },
      { src: img("new-suggest"), alt: "New order suggesting timber while typing: one the team orders, and sizes from a materials list", caption: "Suggestions from the team’s orders and a materials list." },
      { src: img("order"), alt: "An approved order: its PO number with a Copy button, Approved, and buttons for delivered and placed", caption: "The PO number to quote to the supplier, then the next step." },
      { src: img("approvals-dark"), alt: "Approvals in dark mode, on Sojourn’s navy", caption: "Dark mode, built on Sojourn’s navy." },
      { src: img("people"), alt: "People for the admin, grouped into Admins, Authorizers and Staff, each with what they can approve", caption: "People and their limits, for the admin." },
    ],
  },

  designSystem: {
    takeaway: "Nine colours from Sojourn’s own website, and one rule: amber means “do it”.",
    colors: [
      { name: "Amber", value: "#FFB923", usage: "One primary action per screen, with navy text" },
      { name: "Navy", value: "#021828", usage: "Structure: secondary actions, chips, dark mode" },
      { name: "Ink", value: "#212529", usage: "Text" },
      { name: "Grey", value: "#636363", usage: "Secondary text (6:1 on white)" },
      { name: "Green", value: "#166534", usage: "Approved only" },
      { name: "Red", value: "#B91C1C", usage: "Rejected only" },
    ],
    type: {
      family: "Plus Jakarta Sans",
      notes: "One family, chosen over Manrope (too thin outdoors) and Geist (too technical). The font ships with the app rather than loading from Google.",
    },
    components: [
      { name: "Order card", states: ["Pending", "Needs info", "Approved", "Overdue"] },
      { name: "Approval card", states: ["Resting", "Swiping", "Will approve", "Will reject"] },
      { name: "Sheet", states: ["Picker", "Calendar", "Search"] },
      { name: "Button", states: ["Primary", "Secondary", "Pressed", "Disabled"] },
    ],
    motion:
      "Calm, not cute. Motion explains what changed and never decorates. It follows the phone’s reduce-motion setting.",
  },

  accessibility: {
    takeaway: "Usable outdoors and with one hand was the baseline, not a nice extra.",
    done: [
      { title: "Big targets", body: "Buttons and list rows are at least 48px tall, including the small buttons, and the main button is 56px. Calendar days are 44px." },
      { title: "Status never relies on colour", body: "Every status pill has an icon and a word, and green and red are only used for approved and rejected." },
      { title: "Checked on every change", body: "Automated WCAG 2.1 AA checks run on every screen, in light and dark mode, with no violations allowed." },
      { title: "Reduced motion", body: "Swipes and sheets follow the phone’s reduce-motion setting." },
      { title: "Plain words", body: "No jargon like “requisition” or “line item”. Buttons name the outcome: “Approve £420”, “Send for approval”." },
    ],
    gaps: [
      {
        title: "On and off switches",
        body: "The switches for notifications, the app lock and the admin’s rules measure 52 × 32 px on a phone (measured 2 Dec 2026). That passes WCAG AA, but not the app’s own 48px rule. Fix: make the whole row the touch target, at least 48px tall.",
      },
    ],
  },

  build: {
    takeaway: "I designed it and built it with Claude Code, with guardrails so the code stayed trustworthy.",
    intro:
      "This is the clearest example of how I work now: design decisions written down first, then built and tested with AI, then checked on real phones.",
    notes: {
      stack: "Next.js and React in TypeScript, styled with Tailwind, on Supabase (Postgres) and Cloudflare. An installable web app for phones and desktop.",
      built: "The whole app: every screen, the approval rules in the database, phone alerts with email as a fallback, the owner’s reports, and a go-live setup that needs no terminal.",
      hard:
        "No signal on site. Drafts save on the phone as you type, and an order sent offline waits on the phone, then sends itself when the signal is back. Phones are shared on site, so a waiting order is only ever sent by the person who raised it, and each carries its own ID so a retry never makes a duplicate.",
    },
    stats: [
      { value: "206", label: "commits to go-live, to 15 Nov 2026" },
      { value: "108", label: "decisions logged, each with its reason" },
    ],
    steps: [
      {
        title: "Write the product down first",
        body: "A product brief, a design system and a decision log, so every choice has a reason the AI and I can both refer to.",
      },
      {
        title: "Put the rules in the database",
        body: "Approval limits and who can see what are enforced by Postgres functions and row-level security, never only by the screens.",
      },
      {
        title: "Test like a phone on site",
        body: "Flows are tested at phone size, in light and dark, with accessibility checks, plus tests for the database rules.",
      },
      {
        title: "Make go-live possible without a terminal",
        body: "The owner isn’t technical, so setup is one script pasted into a web page, with keys made in the browser.",
      },
    ],
  },

  outcomes: {
    takeaway: "Live, and built to grow with the business.",
    items: [
      "Live at orders.sojournapps.co.uk since 16 November 2026, used by all of Sojourn’s staff: 7 staff, 3 authorizers and 1 admin",
      "£3,580 of orders processed by 23 November 2026",
      "An installable app, so it sits on the home screen like any other",
      "Orders raised in a few answers, most filled in by “Order again”, with drafts that survive no signal",
      "Approval rules by amount that the owner can change without me",
      "Alerts on the phone first, email only when they can’t get through, and a 7am summary of what needs doing",
      "Weekly and monthly summary emails for the owner",
      "Security reviewed end to end before real people used it",
    ],
  },

  reflection: {
    takeaway: "The best feedback came from the person paying the invoices.",
    learned: [
      "“Is this quicker than a text message?” was a better design test than any checklist.",
      "Feedback from real use changed more than my own reviews did: the four-question form and swipe-to-reject both came from the owner.",
      "Writing decisions down made building with AI safer, because every change had a reason to check against.",
    ],
    next: {
      title: "Reading invoices for you",
      body: "The next idea is to read invoice photos automatically and match them to the approved order, so the owner sees any difference at a glance.",
    },
  },
};
