"use client";

import { useEffect, useState } from "react";

const KEY = "motion-paused";
const EVENT = "motion-preference";

const read = () => {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

/** "Pause all clips": one choice for every clip on the site, remembered on this device. */
export function useMotionPaused() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const sync = () => setPaused(read());
    sync();
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);
  const choose = (value: boolean) => {
    try {
      localStorage.setItem(KEY, value ? "1" : "0");
    } catch {
      /* private mode: the choice lasts for this visit */
    }
    setPaused(value);
    window.dispatchEvent(new Event(EVENT));
  };
  return [paused, choose] as const;
}

/** Clips only start by themselves when the visitor hasn't asked their device for less motion or less data. */
export function mayAutoplay() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !connection?.saveData;
}
