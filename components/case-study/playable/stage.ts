/** The violet table the cards sit on. On large screens it's one fixed size throughout, so the page never shifts. */
export const STAGE =
  "relative flex w-full scroll-mt-[4.75rem] overflow-hidden rounded-[2rem] bg-[#5B21B6] px-4 py-5 text-white sm:px-8 sm:py-6 min-h-[25rem] sm:min-h-[30rem] lg:min-h-[43.5rem] print:hidden";

/** On phones and tablets, choosing a topic is shorter, so the cards show on the first screen. Playing needs the room. */
export const STAGE_PLAYING = "!min-h-[43.5rem] max-[374px]:!min-h-[45rem]";
