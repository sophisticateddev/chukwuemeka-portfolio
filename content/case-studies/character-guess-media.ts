import type { ClipMedia } from "@/lib/case-study";

/** Recordings of Character Guess, made by scripts/clips/character-guess. Each language describes them in its own words. */
export const screen = (name: string) => `/images/work/character-guess/screens/${name}.jpg`;

const recording = (name: string) => ({
  video: `/videos/work/character-guess/${name}.v1.mp4`,
  still: `/images/work/character-guess/clips/${name}.jpg`,
});

/** A phone recording */
export const phone = (name: string, description: string, label?: string): ClipMedia => ({
  ...recording(name),
  description,
  width: 780,
  height: 1688,
  frame: "phone",
  label,
});

/** A desktop-shaped recording */
export const wide = (name: "desktop" | "hero", description: string): ClipMedia => ({
  ...recording(name),
  description,
  width: 1600,
  height: name === "desktop" ? 986 : 1000,
  frame: "window",
});
