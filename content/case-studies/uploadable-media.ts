import type { ClipMedia } from "@/lib/case-study";

/** Recordings of Uploadable, made by scripts/clips/uploadable with made-up statements from an "Example Bank". */
const recording = (name: string) => ({
  video: `/videos/work/uploadable/${name}.v1.mp4`,
  still: `/images/work/uploadable/clips/${name}.jpg`,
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
export const wide = (name: string, description: string): ClipMedia => ({
  ...recording(name),
  description,
  width: 1600,
  height: 1000,
  frame: "window",
});
