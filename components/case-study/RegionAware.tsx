"use client";

import { useEffect, useState } from "react";
import type { Region } from "@/lib/region";

/** The region middleware.ts worked out for this visitor. Pre-rendered pages start with the UK version. */
function useRegion(): Region {
  const [region, setRegion] = useState<Region>("intl");
  useEffect(() => {
    const found = document.cookie.match(/(?:^|; )geo=(intl|ca|us)(?:;|$)/)?.[1] as Region | undefined;
    if (found) setRegion(found);
  }, []);
  return region;
}

type Variant = { status: string; cv: { href: string; label: string } };

/** "Open to work" and the status for the visitor's region. Two lines are kept on phones, so a longer status never moves the page. */
export function RegionStatus({ openToWork, variants }: { openToWork: string; variants: Record<Region, Variant> }) {
  const { status } = variants[useRegion()];
  return (
    <p className="flex min-h-[2lh] items-start gap-2.5 font-mono text-[0.8125rem] leading-5 text-ink sm:min-h-0">
      <span aria-hidden="true" className="flex h-[1lh] shrink-0 items-center">
        <span className="h-2 w-2 rounded-full bg-accent" />
      </span>
      <span>
        {openToWork} <span className="text-muted">· {status}</span>
      </span>
    </p>
  );
}

/** The CV for the visitor's region: the UK CV, or the Canadian résumé for Canada and the US. */
export function RegionCv({ variants, where }: { variants: Record<Region, Variant>; where: string }) {
  const region = useRegion();
  const { cv } = variants[region];
  return (
    <a
      href={cv.href}
      download={cv.href.slice(1)}
      className="btn-secondary group"
      data-track="cv-download"
      data-track-where={where}
      data-track-version={region}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 2v8M5 7l3 3 3-3M3 13h10"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-300 ease-out motion-safe:group-hover:translate-y-0.5"
        />
      </svg>
      {cv.label} <span className="sr-only">(PDF)</span>
    </a>
  );
}
