"use client";
import type { Meta, StoryObj } from "@storybook/nextjs";
import type { ClipMedia } from "@/lib/case-study";
import Clip from "./Clip";

// Made-up sample media. No real client or case-study content belongs in stories.
const still =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="390" height="844"><rect width="390" height="844" fill="#6b7079"/><rect x="40" y="80" width="310" height="32" rx="8" fill="#fff" opacity=".7"/><rect x="40" y="150" width="310" height="420" rx="16" fill="#fff" opacity=".35"/></svg>',
  );

const phone: ClipMedia = {
  video: "/videos/storybook-sample.v1.mp4",
  still,
  description: "A made-up recording of a phone app",
  width: 390,
  height: 844,
  frame: "phone",
};

const meta = {
  title: "Composites/Clip",
  component: Clip,
  tags: ["autodocs"],
  args: { media: [phone], locale: "en" },
  decorators: [(Story) => <div className="mx-auto max-w-[18rem]"><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "**Why it's built this way.** A screen recording is evidence, so it plays only when someone can see it: nothing downloads until it's near, and it stops off screen or in a hidden tab. Anything that moves for more than five seconds needs a way to stop it, so each clip has a 44px pause button, under the screen so it never covers the app. Reduced motion, data saving or \"Pause all clips\" leave the still with a play button.",
      },
    },
  },
} satisfies Meta<typeof Clip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Phone: Story = {};
export const Pair: Story = {
  args: { media: [{ ...phone, label: "Host" }, { ...phone, video: `${phone.video}?second`, label: "Friend" }] },
  decorators: [(Story) => <div className="mx-auto max-w-[38rem]"><Story /></div>],
};
export const Window: Story = {
  args: { media: [{ ...phone, width: 1600, height: 1000, frame: "window" }] },
  decorators: [(Story) => <div className="w-[min(100vw-3rem,48rem)]"><Story /></div>],
};
export const French: Story = { args: { locale: "fr" }, globals: { locale: "fr" } };
export const ReducedMotion: Story = { globals: { motion: "reduced" } };
