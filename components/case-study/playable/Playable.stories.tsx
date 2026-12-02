"use client";
import type { Meta, StoryObj } from "@storybook/nextjs";
import Playable from "./index";

const meta = {
  title: "Composites/Playable round",
  component: Playable,
  tags: ["autodocs"],
  args: { note: "A small rebuild of the real game, with real questions.", locale: "en" },
  decorators: [(Story) => <div className="mx-auto max-w-[32rem]"><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "**Why it's built this way.** The fastest way to explain a game is to let someone play it. It runs entirely on the page (no calls to the game, nothing saved), works by keyboard and screen reader, shows right and wrong with icons as well as colour, holds its height so nothing jumps, and has a gentler version for reduced motion.",
      },
    },
  },
} satisfies Meta<typeof Playable>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Topics: Story = {};
export const French: Story = {
  args: { locale: "fr", note: "Une petite reconstitution du vrai jeu, avec de vraies questions traduites." },
  globals: { locale: "fr" },
};
export const ReducedMotion: Story = { globals: { motion: "reduced" } };
/** Uploadable's version: pick a destination and see a result measured with the real app */
export const WillItFit: Story = {
  args: { game: "fit", note: "Real results from Uploadable on a made-up statement, measured in Chrome. Nothing is uploaded here." },
};
/** Sojourn Orders' version: a rebuild of its Approvals screen, with made-up orders and example limits */
export const SwipeToApprove: Story = {
  args: { game: "approve", note: "A small rebuild of the app’s Approvals screen, with made-up orders and example limits. Nothing is sent anywhere." },
};
