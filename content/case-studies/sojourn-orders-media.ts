import type { ClipMedia } from "@/lib/case-study";

/** Recordings of Sojourn Orders, made by scripts/clips/sojourn-orders from a copy of the live app with made-up people, sites and orders. */
const recording = (name: string) => ({
  video: `/videos/work/sojourn-orders/${name}.v1.mp4`,
  still: `/images/work/sojourn-orders/clips/${name}.jpg`,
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
