// Structure for recruiter-focused case studies. Every section is optional except the hero,
// so older projects can use only the parts they have material for.

export type Shot = {
  src: string;
  alt: string;
  caption?: string;
  /** A video of this screen. `src` is then the still shown before it plays. */
  clip?: string;
};

/** A screen recording and the still shown before it plays */
export type ClipMedia = {
  video: string;
  still: string;
  /** What happens in it, for screen readers */
  description: string;
  width: number;
  height: number;
  frame: "phone" | "window";
  /** Shown under the frame, e.g. "Host" */
  label?: string;
};

export type Scene = { title: string; caption: string; media: ClipMedia[] };

/** A recording placed beside the writing it illustrates */
export type Illustration = { caption: string; clip: ClipMedia };

export type Section<T> = {
  /** One bold sentence that tells the story of the section to someone skimming */
  takeaway: string;
} & T;

export type Decision = {
  title: string;
  /** Who I agreed the decision with, e.g. "the PM and the developers" */
  agreedWith?: string;
  context: string;
  options?: string[];
  choice: string;
  why: string;
  tradeoff?: string;
  illustration?: Illustration;
};

/** The short version: something to play, then the work in motion. Projects with one also get a /full page. */
export type QuickLook = {
  headline: string;
  /** One line straight under the headline, for something the headline can't leave unsaid */
  lede?: string;
  /** Your part, in one line */
  role: string;
  /** Which decision in the full story to name above the clips (1 = the first), with the problem and result from `summary`. */
  keyDecision?: number;
  /** Something to try on the page, with a note saying what it is: a round of Character Guess, "fit" for Uploadable's destinations, or "approve" for Sojourn Orders' approvals */
  playable?: { note: string; game?: "fit" | "approve" };
  /** Groups of clips. Each group is laid out differently, so the page doesn't read as a grid of identical boxes. */
  groups?: { title: string; layout: "ways" | "return" | "system"; scenes: Scene[] }[];
  /** Said once above the first clip, e.g. "Recorded with demo players." */
  clipsNote?: string;
  proof?: { results: { value: string; label: string }[]; facts: { label: string; value: string }[] };
};

export type CaseStudy = {
  quickLook?: QuickLook;
  /** Outcome-led line shown above the fold. Lead with the result, not the project name. */
  headline: string;
  status?: string;
  liveUrl?: string;
  /** Button text for liveUrl. Defaults to "View live product"; use "Visit …" when the link is the company's site rather than the exact product shown */
  liveLabel?: string;
  roles: string[];
  summary: { problem: string; did: string; result: string };
  metrics: { value: string; label: string }[];
  /** A recording, or screenshots (at least one of the two; desktop-only products can leave out the phone) */
  hero: { clip?: ClipMedia; /** Shown instead of `clip` on phones, where a desktop recording is too small to read */ phoneClip?: ClipMedia; mobile?: Shot; desktop?: Shot };
  /** Said once under the hero recording, e.g. "Recorded with demo players." */
  clipsNote?: string;
  meta: { label: string; value: string }[];

  origin?: Section<{ body: string[] }>;
  /** The product in use: each recording with what happens and why */
  flows?: Section<{ items: { title: string; what: string; why: string; media: ClipMedia[] }[] }>;
  context?: Section<{ body: string[]; constraints?: string[] }>;
  team?: Section<{
    members: { name: string; role: string; owned: string; me?: boolean }[];
  }>;
  insights?: Section<{ intro?: string; items: { title: string; body: string }[] }>;
  /** How the work was done, with research and design artefacts */
  process?: Section<{ steps: { title: string; body: string }[]; artifacts?: Shot[] }>;
  /** The starting point of a redesign */
  /** "browser" for desktop products; phone frames by default */
  before?: Section<{ intro?: string; shots: Shot[]; frame?: "phone" | "browser" }>;
  decisions?: Section<{ items: Decision[] }>;
  evolution?: Section<{ items: { date: string; title: string; body: string }[] }>;
  mobile?: Section<{ intro?: string; shots: Shot[] }>;
  web?: Section<{ intro?: string; illustration?: Illustration; shots: Shot[] }>;
  designSystem?: Section<{
    colors: { name: string; value: string; usage: string }[];
    /** `specimen` sets the "Aa" sample in the product's own font instead of the portfolio's */
    type: { family: string; notes: string; specimen?: "fredoka" };
    tokens?: { name: string; light: string; dark: string }[];
    components: { name: string; states: string[] }[];
    motion?: string;
    motionIllustration?: Illustration;
  }>;
  accessibility?: Section<{
    done: { title: string; body: string }[];
    gaps?: { title: string; body: string }[];
  }>;
  build?: Section<{
    intro?: string;
    /** A quick snapshot for a hiring manager: the tools, what I built myself, and one hard problem solved */
    notes?: { stack: string; built: string; hard: string };
    /** Headline numbers for the build, e.g. commits or tests */
    stats?: { value: string; label: string }[];
    steps: { title: string; body: string }[];
    /** How the repo is set up so AI output stays reviewable */
    setup?: { title: string; items: string[] }[];
    /** One real snippet from the codebase, with why it exists */
    snippet?: { file: string; language: string; code: string; caption: string };
    /** Real mistakes AI made and how they were caught. Each should trace to a commit. */
    mistakes?: { title: string; wrong: string; caught: string; guardrail?: string }[];
  }>;
  outcomes?: Section<{ items: string[] }>;
  /** Real quotes only. The section is hidden while this is empty. */
  testimonials?: { quote: string; name: string; context?: string }[];
  reflection?: Section<{ learned: string[]; next?: { title: string; body: string } }>;
};
