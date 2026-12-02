"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Arrow from "@/components/Arrow";
import type { Locale } from "@/lib/i18n";
import { fitCopy } from "./fit-copy";
import { destinations, ORIGINAL_MB, results, type Check, type Destination, type Outcome } from "./fit-data";
import { FIT_STAGE } from "./stage";

const APP = "https://uploadablepdf.com/app";
/** The meter's full width: the largest limit, so every destination's limit has its own place on it */
const SCALE_MB = 12;
const pictures: Outcome[] = ["original", "smaller", "tight", "bw"];

/** Pick a destination and see what Uploadable did to one statement. Measured beforehand: nothing is processed or sent here. */
export default function Fit({ locale }: { locale: Locale }) {
  const t = fitCopy[locale];
  const [picked, setPicked] = useState<Destination | null>(null);
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const result = picked ? results[picked] : null;

  const number = (n: number) => n.toLocaleString(locale === "fr" ? "fr-CA" : "en-GB", { maximumFractionDigits: 2 });
  const megabytes = (n: number) => (n < 1 && n !== 0.5 ? `${number(Math.round(n * 1000))}\u00a0${t.kilo}` : `${number(n)}\u00a0${t.unit}`);

  const size = result?.size ?? ORIGINAL_MB;
  const outcome: Outcome = result?.outcome ?? "original";
  const verdictOf = (d: Destination) => (results[d].outcome === "bw" ? t.fitsBw : t.fits)(megabytes(results[d].limit));
  const verdict = picked ? verdictOf(picked) : t.waiting;
  const note = result ? t.notes[result.outcome] : t.waitingNote;

  const pick = (d: Destination) => {
    if (!picked) window.umami?.track("play-start", { destination: d });
    setPicked(d);
  };

  // The result sits above the buttons: on a short screen, bring it back into view when it changes
  useEffect(() => {
    if (picked) card.current?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [picked, reduce]);

  // While it's on screen, phones hide the floating buttons, which would cover the choices (see globals.css).
  // The choices are on the first screen, so this applies before anything is picked.
  useEffect(() => {
    if (!stage.current) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => root.toggleAttribute("data-playing", entry.isIntersecting));
    observer.observe(stage.current);
    return () => {
      observer.disconnect();
      root.removeAttribute("data-playing");
    };
  }, []);

  return (
    <div ref={stage} className={FIT_STAGE}>
      <h2 className="font-serif text-[1.75rem] font-medium leading-tight sm:text-[2rem]">{t.title}</h2>
      <p className="mt-1 text-[color:var(--up-label-2)]">{t.intro}</p>

      <fieldset className="mt-4">
        <legend className="sr-only">{t.legend}</legend>
        <div className="grid grid-cols-2 gap-2">
          {destinations.map((d) => (
            <label
              key={d}
              className="relative flex min-h-[3.25rem] cursor-pointer flex-col justify-center rounded-xl bg-[var(--up-card)] px-3 py-1.5 leading-tight transition-transform duration-150 ease-out has-[:checked]:bg-[#0071E3] has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--up-label)] motion-safe:active:scale-[0.97]"
            >
              <input
                type="radio"
                name="uploadable-destination"
                value={d}
                checked={picked === d}
                onChange={() => pick(d)}
                className="absolute inset-0 z-10 cursor-pointer appearance-none rounded-xl opacity-0"
              />
              <span className="text-[0.9375rem] font-semibold">{t.destinations[d]}</span>
              <span className="text-[0.8125rem] opacity-90">{megabytes(results[d].limit)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div ref={card} className="mt-3 scroll-my-24 rounded-2xl bg-[var(--up-card)] p-4 shadow-[0_8px_24px_rgb(22_24_29/0.1)]">
        <div className="flex items-start gap-4">
          <div className="relative aspect-[252/348] w-14 shrink-0 min-[360px]:w-[4.75rem] sm:w-24">
            {pictures.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element -- four small pictures that swap in place
              <img
                key={p}
                src={`/images/work/uploadable/results/${p}.jpg`}
                alt={p === outcome ? t.alt[p === "bw" || p === "original" ? p : "colour"] : ""}
                aria-hidden={p !== outcome}
                width={252}
                height={348}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 motion-reduce:transition-none ${p === outcome ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <Held
              all={[t.waiting, ...destinations.map(verdictOf)]}
              current={verdict}
              className={`text-xl font-semibold leading-[1.3] sm:text-2xl sm:leading-[1.25] ${result ? "text-[color:var(--up-good)]" : ""}`}
            />
            <p className="mt-1 whitespace-nowrap max-[374px]:text-[0.9375rem]">
              <span className="font-semibold min-[375px]:text-lg">{megabytes(size)}</span>
              {result && <span className="text-[color:var(--up-label-2)]"> {t.of(megabytes(result.limit))}</span>}
            </p>
            {/* The bar is the file; the mark is the destination's limit */}
            <div aria-hidden="true" className="relative mt-2 h-1.5 rounded-full bg-[var(--up-track)]">
              <div className="absolute inset-0 overflow-hidden rounded-full">
                <div
                  className={`h-full origin-left transition-transform duration-500 ease-out motion-reduce:transition-none ${result ? "bg-[var(--up-bar)]" : "bg-[var(--up-label-2)]"}`}
                  style={{ transform: `scaleX(${size / SCALE_MB})` }}
                />
              </div>
              {result && (
                <span
                  className="absolute -top-1 h-3.5 w-0.5 -translate-x-1/2 rounded-full bg-[var(--up-label)] transition-[left] duration-500 ease-out motion-reduce:transition-none"
                  style={{ left: `${Math.min(99.5, (result.limit / SCALE_MB) * 100)}%` }}
                />
              )}
            </div>
          </div>
        </div>
        <Held all={[t.waitingNote, ...Object.values(t.notes)]} current={note} className="mt-3 text-[0.9375rem] leading-[1.5]" />
        <div className="mt-2 grid text-sm text-[color:var(--up-label-2)]">
          {/* The longest list holds the height for all of them */}
          <Checks list={results.immiaccount.checks} locale={locale} className="invisible [grid-area:1/1]" />
          {result && <Checks list={result.checks} locale={locale} className="[grid-area:1/1]" />}
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {result ? `${t.destinations[picked!]}: ${verdict}. ${megabytes(size)} ${t.of(megabytes(result.limit))}. ${note}` : ""}
      </p>

      <a
        href={result ? `${APP}?preset=${result.preset}` : APP}
        target="_blank"
        rel="noopener noreferrer"
        data-track="play-keep-playing"
        data-track-destination={picked ?? "none"}
        className="group mt-auto inline-flex min-h-[44px] items-center gap-2 self-start pt-3 font-semibold text-[color:var(--up-link)] underline-offset-4 hover:underline"
      >
        {t.open}
        <Arrow direction="up-right" />
        <span className="sr-only">{t.newTab}</span>
      </a>
    </div>
  );
}

/** Shows one of several texts while holding room for the longest, so nothing moves when it changes */
function Held({ all, current, className }: { all: string[]; current: string; className: string }) {
  return (
    <div className={`grid ${className}`}>
      {Array.from(new Set(all)).map((text) => (
        <p key={text} className={`self-center [grid-area:1/1] ${text === current ? "" : "invisible"}`}>
          {text}
        </p>
      ))}
    </div>
  );
}

function Checks({ list, locale, className }: { list: Check[]; locale: Locale; className: string }) {
  const t = fitCopy[locale];
  return (
    <p className={`flex flex-wrap content-start gap-x-3 gap-y-0.5 ${className}`}>
      <span className="sr-only">{t.checksTitle}:</span>
      {list.map((c) => (
        <span key={c} className="inline-flex items-center gap-1 whitespace-nowrap">
          <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 text-[color:var(--up-good)]">
            <path d="M2 6.5 4.8 9 10 3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t.checks[c]}
        </span>
      ))}
    </p>
  );
}
