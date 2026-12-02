import type { Locale } from "@/lib/i18n";
import type { Check, Destination, Outcome } from "./fit-data";

/** Words for the "Will it fit?" panel. Verdicts and notes follow the app's own. */
const en = {
  region: "Try Uploadable’s destinations",
  title: "Will it fit?",
  intro: "One bank statement, 8.68 MB. Where is it going?",
  legend: "Destination",
  destinations: {
    ircc: "Canada IRCC",
    immiaccount: "Australia visa",
    uk: "UK visa",
    nvc: "US visa (NVC)",
    uscis: "USCIS online",
    schengen: "Schengen visa",
    mortgage: "Mortgage or rent",
    custom: "Your own limit",
  } as Record<Destination, string>,
  waiting: "Pick a destination",
  waitingNote: "Each one has its own upload limit. See what Uploadable does to fit it.",
  fits: (limit: string) => `Fits the ${limit} limit`,
  fitsBw: (limit: string) => `Fits ${limit}, in black and white`,
  of: (limit: string) => `of ${limit}`,
  notes: {
    smaller: "Only the pictures inside were made smaller. The text is unchanged.",
    tight: "A tighter limit, so the pictures were made smaller still. The text is unchanged.",
    original: "Already small enough, so it’s kept at original quality.",
    bw: "Colour was removed so it fits. The text is sharp and can still be searched.",
  } as Record<Outcome, string>,
  checksTitle: "Checked",
  checks: { size: "Size", pdf: "PDF", name: "File name", password: "No password", fields: "No form fields" } as Record<Check, string>,
  alt: { original: "The statement’s first page, unchanged", colour: "The result’s first page, still in colour", bw: "The result’s first page, in black and white" },
  open: "Try it with your own files",
  newTab: "(opens in a new tab)",
  unit: "MB",
  kilo: "KB",
};

const fr: typeof en = {
  region: "Essayer les destinations d’Uploadable",
  title: "Est-ce que ça passe?",
  intro: "Un relevé bancaire de 8,68\u00a0Mo. Où va-t-il?",
  legend: "Destination",
  destinations: {
    ircc: "IRCC (Canada)",
    immiaccount: "Visa australien",
    uk: "Visa britannique",
    nvc: "Visa américain (NVC)",
    uscis: "USCIS en ligne",
    schengen: "Visa Schengen",
    mortgage: "Prêt ou location",
    custom: "Votre limite",
  },
  waiting: "Choisissez une destination",
  waitingNote: "Chacune a sa limite de téléversement. Voyez ce que fait Uploadable pour la respecter.",
  fits: (limit) => `Sous la limite de ${limit}`,
  fitsBw: (limit) => `Sous ${limit}, en noir et blanc`,
  of: (limit) => `sur ${limit}`,
  notes: {
    smaller: "Seules les images du fichier ont été réduites. Le texte est intact.",
    tight: "Limite plus serrée\u00a0: les images ont été réduites davantage. Le texte est intact.",
    original: "Déjà assez léger\u00a0: le fichier garde sa qualité d’origine.",
    bw: "La couleur a été retirée pour passer. Le texte reste net et consultable.",
  },
  checksTitle: "Vérifié",
  checks: { size: "Taille", pdf: "PDF", name: "Nom du fichier", password: "Sans mot de passe", fields: "Sans champs de formulaire" },
  alt: { original: "La première page du relevé, inchangée", colour: "La première page du résultat, toujours en couleur", bw: "La première page du résultat, en noir et blanc" },
  open: "Essayer avec vos fichiers",
  newTab: "(s’ouvre dans un nouvel onglet)",
  unit: "Mo",
  kilo: "Ko",
};

export const fitCopy: Record<Locale, typeof en> = { en, fr };
