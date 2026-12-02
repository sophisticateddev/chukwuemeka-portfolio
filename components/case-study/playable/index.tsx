"use client";

import dynamic from "next/dynamic";
import type { Locale } from "@/lib/i18n";
import { copy } from "./copy";
import { approveCopy } from "./approve-copy";
import { fitCopy } from "./fit-copy";
import { APPROVE_STAGE, FIT_HOLD, FIT_STAGE, STAGE } from "./stage";

// Loads on its own after the page, so it doesn't slow the first view. Until then (or without JavaScript),
// the space is already held, with a link to the live game. One per language, so each holds its own words.
const load = (locale: Locale) =>
  dynamic(() => import("./Round"), {
    ssr: false,
    loading: () => (
      <div className={STAGE}>
        <div className="m-auto text-center">
          <h2 className="mx-auto max-w-[14ch] text-[2rem] font-semibold leading-[1.1] sm:text-[2.5rem]">{copy[locale].title}</h2>
          <noscript>
            <a href="https://characterguess.com/play" className="mt-6 inline-block text-lg font-semibold underline">
              {copy[locale].liveFallback}
            </a>
          </noscript>
        </div>
      </div>
    ),
  });
const rounds = { en: load("en"), fr: load("fr") };

const loadFit = (locale: Locale) =>
  dynamic(() => import("./Fit"), {
    ssr: false,
    loading: () => (
      <div className={`${FIT_STAGE} ${FIT_HOLD[locale]}`}>
        <h2 className="font-serif text-2xl font-medium">{fitCopy[locale].title}</h2>
        <noscript>
          <a href="https://uploadablepdf.com/app" className="mt-4 inline-block font-semibold underline">
            {fitCopy[locale].open}
          </a>
        </noscript>
      </div>
    ),
  });
const fits = { en: loadFit("en"), fr: loadFit("fr") };

const loadApprove = (locale: Locale) =>
  dynamic(() => import("./Approve"), {
    ssr: false,
    loading: () => (
      <div className={`${APPROVE_STAGE} min-h-[30rem]`}>
        <h2 className="font-serif text-[1.75rem] font-medium leading-tight sm:text-[2rem]">{approveCopy[locale].title}</h2>
      </div>
    ),
  });
const approvals = { en: loadApprove("en"), fr: loadApprove("fr") };

export default function Playable({ note, locale, game }: { note: string; locale: Locale; game?: "fit" | "approve" }) {
  if (game === "approve") {
    const Approve = approvals[locale];
    return (
      <section aria-label={approveCopy[locale].region} data-reader-skip>
        <Approve locale={locale} />
        <p className="mt-4 text-sm text-muted">{note}</p>
      </section>
    );
  }
  if (game === "fit") {
    const Fit = fits[locale];
    return (
      <section aria-label={fitCopy[locale].region} data-reader-skip>
        <Fit locale={locale} />
        <p className="mt-4 text-sm text-muted">{note}</p>
      </section>
    );
  }
  const Round = rounds[locale];
  return (
    <section aria-label={copy[locale].region} data-reader-skip>
      <Round locale={locale} />
      <p className="mt-4 text-sm text-muted">{note}</p>
    </section>
  );
}
