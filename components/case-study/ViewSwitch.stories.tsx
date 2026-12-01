import type { Meta, StoryObj } from "@storybook/nextjs";
import ViewSwitch from "./ViewSwitch";

const meta = {
  title: "Composites/ViewSwitch",
  component: ViewSwitch,
  tags: ["autodocs"],
  args: { slug: "sample-app", view: "quick", locale: "en" },
  parameters: {
    docs: {
      description: {
        component:
          "**Why it's built this way.** Two real links, not tabs: each version of a case study has its own address, so it can be shared, opens without JavaScript and works with the Back button. The current one is marked with `aria-current`, weight and an underline, never by colour alone.",
      },
    },
  },
} satisfies Meta<typeof ViewSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const QuickLook: Story = {};
export const FullStory: Story = { args: { view: "full" } };
export const French: Story = { args: { locale: "fr" }, globals: { locale: "fr" } };
