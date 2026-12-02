/** The violet table the cards sit on. On large screens it's one fixed size throughout, so the page never shifts. */
export const STAGE =
  "relative flex w-full scroll-mt-[4.75rem] overflow-hidden rounded-[2rem] bg-[#5B21B6] px-4 py-5 text-white sm:px-8 sm:py-6 min-h-[25rem] sm:min-h-[30rem] lg:min-h-[43.5rem] print:hidden";

/** On phones and tablets, choosing a topic is shorter, so the cards show on the first screen. Playing needs the room. */
export const STAGE_PLAYING = "!min-h-[43.5rem] max-[374px]:!min-h-[45rem]";

/** Uploadable's "Will it fit?" panel, in the product's own colours (see .fit-demo in globals.css). Held at one height. */
export const FIT_STAGE =
  "fit-demo flex w-full flex-col rounded-[2rem] border border-line bg-[var(--up-bg)] p-4 text-[color:var(--up-label)] sm:p-7 print:hidden";

/** Sojourn Orders' "Swipe to approve" panel, in the app's own colours (see .so-demo in globals.css). Held at one height. */
export const APPROVE_STAGE =
  "so-demo relative flex w-full flex-col overflow-hidden rounded-[2rem] border border-line bg-[var(--so-bg)] p-4 text-[color:var(--so-text)] sm:p-6 print:hidden";

/** The loaded "Will it fit?" panel's height by width and language (measured 2 Dec 2026), held while it loads so the page doesn't jump. */
export const FIT_HOLD = {
  en: "min-h-[43.5rem] max-[359px]:min-h-[46rem] min-[400px]:min-h-[42rem] sm:min-h-[41rem]",
  fr: "min-h-[45.5rem] max-[359px]:min-h-[51.5rem] min-[400px]:min-h-[42.5rem] sm:min-h-[41rem]",
} as const;
