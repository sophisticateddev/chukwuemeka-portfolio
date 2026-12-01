"use client";

import Image from "next/image";
import type { ClipMedia } from "@/lib/case-study";
import { PlayPauseIcon } from "./MotionToggle";
import { useClip } from "./useClip";
import ZoomTrigger from "./ZoomTrigger";

export const clipCopy = {
  en: { play: "Play clip", pause: "Pause clip", enlarge: "Enlarge clip" },
  fr: { play: "Lire la vidéo", pause: "Mettre la vidéo en pause", enlarge: "Agrandir la vidéo" },
};

/** Phones are sized so a whole screen and its buttons fit in the window: 0.462 is a phone's width over its height */
export const PHONE_WIDTH = "clamp(14rem, calc((100svh - 15rem) * 0.462), 18rem)";

export const clipControl =
  "flex h-11 w-11 items-center justify-center rounded-full border border-control text-ink transition-[background-color,transform] duration-150 hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-safe:active:scale-95";

/**
 * One or two screen recordings with their stills, and buttons to pause or enlarge them (see useClip for when they play).
 * The still shows first, and is all there is without JavaScript.
 */
export default function Clip({
  media,
  locale,
  sizes = "(min-width: 768px) 320px, 80vw",
  priority = false,
}: {
  media: ClipMedia[];
  locale: "en" | "fr";
  sizes?: string;
  priority?: boolean;
}) {
  const { root, video, playing, started, toggle } = useClip();
  const t = clipCopy[locale];

  return (
    <div ref={root}>
      <div className={media.length > 1 ? "grid grid-cols-2 gap-3 sm:gap-8" : undefined}>
      {media.map((m, i) => (
        <div key={m.video}>
          <div
            className={
              m.frame === "phone"
                ? "rounded-[1.9rem] border border-control/60 bg-[#050506] p-1.5 shadow-[0_30px_80px_-30px_var(--elev)] sm:rounded-[2.4rem] sm:p-2"
                : "overflow-hidden rounded-2xl border border-line shadow-[0_30px_80px_-40px_var(--elev)]"
            }
          >
            <div
              className={`relative overflow-hidden ${m.frame === "phone" ? "rounded-[1.55rem] sm:rounded-[1.9rem]" : ""}`}
              style={{ aspectRatio: `${m.width} / ${m.height}` }}
            >
              <Image src={m.still} alt={m.description} fill sizes={sizes} priority={priority} className="object-cover" />
              <video {...video(m.video, i)} className={`absolute inset-0 h-full w-full object-cover ${started ? "" : "opacity-0"}`} />
              <ZoomTrigger shot={{ src: m.still, alt: m.description, clip: m.video }} chip="none" />
            </div>
          </div>
          {m.label && <p className="mt-3 text-center font-mono text-xs uppercase tracking-[0.14em] text-muted">{m.label}</p>}
        </div>
      ))}
      </div>
      {/* Under the screens, so nothing covers what's in them. The screens themselves also open full size. */}
      <div className="mt-4 flex justify-center gap-3">
        <button type="button" onClick={toggle} aria-label={playing ? t.pause : t.play} className={clipControl}>
          <PlayPauseIcon playing={playing} />
        </button>
        <button
          type="button"
          onClick={() => root.current?.querySelector<HTMLButtonElement>("button[data-zoom-src]")?.click()}
          aria-label={t.enlarge}
          aria-haspopup="dialog"
          className={clipControl}
        >
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9" />
          </svg>
        </button>
      </div>
    </div>
  );
}
