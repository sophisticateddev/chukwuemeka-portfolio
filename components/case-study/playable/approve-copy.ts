import type { Locale } from "@/lib/i18n";
import type { Decision, Order } from "./approve-data";

/** Words for the "Swipe to approve" panel. Buttons, sheets and messages follow the app's own (Nov 2026). */
const en = {
  region: "Try approving orders in Sojourn Orders",
  title: "Swipe to approve",
  intro: (limit: string) => `You can approve up to ${limit}.`,
  waiting: (n: number, total: string) => `${n} waiting · ${total}`,
  when: {
    delivery: { tomorrow: "Delivery tomorrow", friday: "Delivery by Friday", monday: "Delivery by Monday" },
    collection: { tomorrow: "Collect tomorrow", friday: "Collect by Friday", monday: "Collect by Monday" },
  } as Record<Order["fulfilment"], Record<Order["when"], string>>,
  po: "PO",
  site: "Site",
  supplier: "Supplier",
  needsTwo: "Needs 2 approvals",
  approve: (amount: string) => `Approve ${amount}`,
  ask: "Ask",
  askLabel: "Ask a question",
  reject: "Reject",
  swipeHint: "Swipe right to approve, left to reject. Or use the buttons.",
  approveSide: "Approve",
  rejectSide: "Reject",
  sheet: {
    reject: { title: "Reject this order", submit: "Reject order", chips: ["Too expensive", "Use the usual supplier", "Not needed right now", "Get another quote"] },
    ask: { title: "Ask a question", submit: "Send question", chips: ["Which supplier quoted this?", "Can you send the quote?", "Is there a cheaper option?", "Which site is it for?"] },
    told: (name: string) => `${name} will be told.`,
    pick: "Choose one",
    cancel: "Cancel",
  },
  toast: {
    approved: (amount: string, name: string) => `Approved ${amount} for ${name}`,
    second: "Approved. It needs one more person.",
    rejected: "Rejected. They’ve been told why.",
    asked: "Question sent",
    undo: "Undo",
  },
  done: "All caught up",
  status: { approved: "Approved", second: "Needs 1 more", rejected: "Rejected", asked: "Asked" } as Record<Decision, string>,
  rules: (auto: string, two: string) => `Orders under ${auto} never reach you: they’re approved automatically. From ${two}, two people approve.`,
  example: "Example limits.",
  again: "Start again",
};

const fr: typeof en = {
  region: "Essayer d’approuver des commandes dans Sojourn Orders",
  title: "Glisser pour approuver",
  intro: (limit) => `Vous pouvez approuver jusqu’à ${limit}.`,
  waiting: (n, total) => `${n} en attente · ${total}`,
  when: {
    delivery: { tomorrow: "Livraison demain", friday: "Livraison d’ici vendredi", monday: "Livraison d’ici lundi" },
    collection: { tomorrow: "À récupérer demain", friday: "À récupérer d’ici vendredi", monday: "À récupérer d’ici lundi" },
  },
  po: "BC",
  site: "Chantier",
  supplier: "Fournisseur",
  needsTwo: "Deux approbations requises",
  approve: (amount) => `Approuver ${amount}`,
  ask: "Demander",
  askLabel: "Poser une question",
  reject: "Refuser",
  swipeHint: "Glissez à droite pour approuver, à gauche pour refuser. Ou utilisez les boutons.",
  approveSide: "Approuver",
  rejectSide: "Refuser",
  sheet: {
    reject: { title: "Refuser cette commande", submit: "Refuser la commande", chips: ["Trop cher", "Prendre le fournisseur habituel", "Pas nécessaire pour l’instant", "Demander une autre soumission"] },
    ask: { title: "Poser une question", submit: "Envoyer la question", chips: ["Quel fournisseur a fait la soumission?", "Pouvez-vous envoyer la soumission?", "Y a-t-il moins cher?", "Pour quel chantier?"] },
    told: (name) => `${name} sera avisé.`,
    pick: "Choisissez une raison",
    cancel: "Annuler",
  },
  toast: {
    approved: (amount, name) => `${amount} approuvé pour ${name}`,
    second: "Approuvée. Il faut encore une personne.",
    rejected: "Refusée. La raison a été transmise.",
    asked: "Question envoyée",
    undo: "Annuler",
  },
  done: "Tout est à jour",
  status: { approved: "Approuvée", second: "Encore 1 requise", rejected: "Refusée", asked: "Question posée" },
  rules: (auto, two) => `Les commandes de moins de ${auto} ne vous arrivent pas : elles sont approuvées automatiquement. À partir de ${two}, deux personnes approuvent.`,
  example: "Limites données en exemple.",
  again: "Recommencer",
};

export const approveCopy: Record<Locale, typeof en> = { en, fr };
