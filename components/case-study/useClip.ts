"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { mayAutoplay, useMotionPaused } from "./motionPreference";

/**
 * When a recording (or a set shown side by side) loads and plays.
 *
 * Nothing downloads until it's nearly in view, and it plays only while on screen in a visible tab. Reduced motion,
 * data saving, "Pause all clips" or a blocked autoplay leave it still until the visitor presses play.
 * Recordings of the same moment (two phones in one game) play together and are kept in step.
 */
export function useClip() {
  const root = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [pausedAll] = useMotionPaused();
  const [near, setNear] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  /** What the visitor last pressed on this clip. Overrides the automatic choice until "Pause all" changes. */
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [auto, setAuto] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setAuto(mayAutoplay());
    const el = root.current!;
    const load = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "400px 0px" });
    // Play once a good part of it shows: half of a short clip, or as much of a tall one as a small screen can show
    const view = new IntersectionObserver(
      ([e]) => setOnScreen(e.isIntersecting && (e.intersectionRatio >= 0.5 || e.intersectionRect.height >= window.innerHeight * 0.6)),
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    load.observe(el);
    view.observe(el);
    const visibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      load.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => setChoice(null), [pausedAll]);

  const wanted = choice ? choice === "play" : auto && !pausedAll;
  const shouldPlay = wanted && onScreen && !tabHidden;

  useEffect(() => {
    const all = videos.current.filter((v): v is HTMLVideoElement => !!v);
    if (!near || !all.length) return;
    if (!shouldPlay) {
      all.forEach((v) => v.pause());
      return;
    }
    let cancelled = false;
    Promise.all(all.map((v) => v.play())).catch((error: Error) => {
      // The browser refused to start it by itself (for example in Low Power Mode): offer the button instead
      if (!cancelled && error.name === "NotAllowedError") setChoice("pause");
    });
    return () => {
      cancelled = true;
    };
  }, [near, shouldPlay]);

  // Keep a second recording in step with the first
  const align = useCallback(() => {
    const [lead, ...rest] = videos.current;
    if (!lead) return;
    for (const v of rest) {
      if (v && Math.abs(v.currentTime - lead.currentTime) > 0.1) v.currentTime = lead.currentTime;
    }
  }, []);

  /** Everything a <video> needs. `i` is its place when several play together. */
  const video = (src: string, i = 0) => ({
    ref: (v: HTMLVideoElement | null) => {
      videos.current[i] = v;
    },
    src: near ? src : undefined,
    muted: true,
    loop: true,
    playsInline: true,
    preload: "auto",
    "aria-hidden": true,
    tabIndex: -1,
    onPlaying: () => {
      setStarted(true);
      if (i === 0) setPlaying(true);
    },
    onPause: () => {
      if (i === 0) setPlaying(false);
    },
    onTimeUpdate: i === 0 ? align : undefined,
  });

  return { root, video, playing, started, toggle: () => setChoice(playing ? "pause" : "play") };
}
