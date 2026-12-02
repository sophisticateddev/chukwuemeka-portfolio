// Real results: one made-up "Example Bank" statement built by Uploadable for each destination, measured in Chrome
// on 1 Dec 2026 from the live commit 62638fe (scripts/clips/uploadable/measure.mjs). Re-measure if the app changes.
export type Destination = "ircc" | "immiaccount" | "uk" | "nvc" | "uscis" | "schengen" | "mortgage" | "custom";
export type Outcome = "smaller" | "tight" | "original" | "bw";
export type Check = "size" | "pdf" | "name" | "password" | "fields";

/** The statement before anything is done to it, in MB */
export const ORIGINAL_MB = 8.68;

export const results: Record<Destination, { preset: string; limit: number; size: number; outcome: Outcome; checks: Check[] }> = {
  ircc: { preset: "ircc-4mb", limit: 4, size: 2.29, outcome: "smaller", checks: ["size", "pdf", "password", "fields"] },
  immiaccount: { preset: "immiaccount", limit: 5, size: 2.29, outcome: "smaller", checks: ["size", "pdf", "name", "password", "fields"] },
  uk: { preset: "uk-visa", limit: 6, size: 2.29, outcome: "smaller", checks: ["size", "pdf", "password", "fields"] },
  nvc: { preset: "us-nvc", limit: 2, size: 1.62, outcome: "tight", checks: ["size", "pdf", "password", "fields"] },
  uscis: { preset: "uscis", limit: 12, size: 8.68, outcome: "original", checks: ["size", "pdf", "password", "fields"] },
  schengen: { preset: "schengen", limit: 2, size: 1.62, outcome: "tight", checks: ["size", "password", "fields"] },
  mortgage: { preset: "mortgage-rental", limit: 4, size: 2.29, outcome: "smaller", checks: ["size", "password", "fields"] },
  custom: { preset: "custom", limit: 0.5, size: 0.182, outcome: "bw", checks: ["size", "password", "fields"] },
};
export const destinations = Object.keys(results) as Destination[];
