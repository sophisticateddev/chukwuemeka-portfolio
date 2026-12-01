import type { Locale } from "@/lib/i18n";
import type { Topic } from "./questions";

/** Words for the playable round. Labels and reactions follow the game's own. */
const en = {
  region: "Playable round of Character Guess",
  title: "How much do you really know?",
  pick: "Pick a card. Five questions, no sign-up.",
  topics: { football: "Football", music: "Music", bible: "Bible" } as Record<Topic, string>,
  play: (topic: string) => `Play ${topic}, 5 questions`,
  back: "Change topic",
  progress: (n: number, total: number) => `${n} of ${total}`,
  question: (n: number, total: number) => `Question ${n} of ${total}`,
  right: ["Nailed it!", "Spot on!", "Correct!", "You’re rolling!", "On fire!"],
  wrong: (answer: string) => `Not quite. It’s ${answer}.`,
  correctAnswer: "Correct answer",
  yourAnswer: "Your answer, incorrect",
  from: (source: string) => `From ${source}`,
  next: "Next",
  results: "See results",
  result: (right: number, total: number): string =>
    right === total ? "Flawless!" : right >= 4 ? "Brilliant!" : right >= 3 ? "Nice one!" : "Good warm-up!",
  resultScore: (right: number, total: number) => `You got ${right} of ${total} right`,
  keepPlaying: (topic: string) => `Keep playing ${topic}`,
  again: "Play again",
  newTab: "(opens in a new tab)",
  liveFallback: "Play Character Guess",
};

const fr: typeof en = {
  region: "Partie jouable de Character Guess",
  // No hyphenated words: the heading would break at the hyphen
  title: "Testez vos connaissances!",
  pick: "Choisissez une carte. Cinq questions, sans compte.",
  topics: { football: "Football", music: "Musique", bible: "Bible" },
  play: (topic) => `Jouer\u00a0: ${topic}, 5 questions`,
  back: "Changer de thème",
  progress: (n, total) => `${n} sur ${total}`,
  question: (n, total) => `Question ${n} sur ${total}`,
  right: ["En plein dans le mille!", "Bien vu!", "Bonne réponse!", "Vous êtes lancé!", "En feu!"],
  wrong: (answer) => `Raté. C’était\u00a0: ${answer}.`,
  correctAnswer: "Bonne réponse",
  yourAnswer: "Votre réponse, incorrecte",
  from: (source) => `Tiré de ${source}`,
  next: "Suivant",
  results: "Voir le résultat",
  result: (right, total) => (right === total ? "Sans faute!" : right >= 4 ? "Brillant!" : right >= 3 ? "Bien joué!" : "Bon échauffement!"),
  resultScore: (right, total) => `${right} ${right > 1 ? "bonnes réponses" : "bonne réponse"} sur ${total}`,
  keepPlaying: () => "Continuer à jouer en ligne",
  again: "Rejouer",
  newTab: "(s’ouvre dans un nouvel onglet)",
  liveFallback: "Jouer à Character Guess",
};

export const copy: Record<Locale, typeof en> = { en, fr };
