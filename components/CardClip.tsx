"use client";

import Image from "next/image";
import { clipControl, clipCopy, PHONE_WIDTH } from "./case-study/Clip";
import { PlayPauseIcon } from "./case-study/MotionToggle";
import { useClip } from "./case-study/useClip";
import { useLocale } from "@/lib/useLocale";

/**
 * The recording on a work card. Decorative, like a card's cover image: the card's title and text say what the
 * project is. The card stays one link, and the pause button sits above it, under the screen.
 */
export default function CardClip({
  video: src,
  still,
  shape,
  className = "",
}: {
  video: string;
  still: string;
  shape: "window" | "phone";
  className?: string;
}) {
  const { root, video, playing, started, toggle } = useClip();
  const { locale } = useLocale();
  const t = clipCopy[locale];
  const phone = shape === "phone";

  const screen = (
    <div className={`relative overflow-hidden ${phone ? "aspect-[780/1688] rounded-[1.55rem]" : "aspect-[16/10]"}`}>
      <Image src={still} alt="" fill sizes={phone ? "288px" : "(min-width: 1152px) 1088px, 100vw"} className="object-cover" />
      <video {...video(src)} className={`absolute inset-0 h-full w-full object-cover ${started ? "" : "opacity-0"}`} />
    </div>
  );

  return (
    <div ref={root} className={className}>
      {phone ? (
        <div className="rounded-2xl border border-line bg-surface px-4 py-8">
          <div
            className="mx-auto rounded-[1.9rem] border border-control/60 bg-[#050506] p-1.5 shadow-[0_30px_80px_-30px_var(--elev)]"
            style={{ maxWidth: PHONE_WIDTH }}
          >
            {screen}
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-line bg-raised">{screen}</div>
      )}
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? t.pause : t.play}
          data-track="clips-motion"
          // Above the card's stretched link, so pressing it doesn't open the case study
          className={`relative z-10 ${clipControl}`}
        >
          <PlayPauseIcon playing={playing} />
        </button>
      </div>
    </div>
  );
}
