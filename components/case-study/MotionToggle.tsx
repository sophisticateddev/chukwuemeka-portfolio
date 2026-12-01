"use client";

import { useMotionPaused } from "./motionPreference";

const copy = {
  en: { pause: "Pause all clips", play: "Play all clips" },
  fr: { pause: "Mettre les vidéos en pause", play: "Relancer les vidéos" },
};

export default function MotionToggle({ locale }: { locale: "en" | "fr" }) {
  const [paused, choose] = useMotionPaused();
  return (
    <button type="button" onClick={() => choose(!paused)} data-track="clips-motion" className="btn-secondary">
      <PlayPauseIcon playing={!paused} />
      {paused ? copy[locale].play : copy[locale].pause}
    </button>
  );
}

export function PlayPauseIcon({ playing }: { playing: boolean }) {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
      {playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 2l10 6-10 6z" />}
    </svg>
  );
}
