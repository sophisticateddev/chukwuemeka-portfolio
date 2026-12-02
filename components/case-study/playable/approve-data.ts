/**
 * Made-up orders for the "Swipe to approve" panel, in the style of Sojourn Orders' own demo data
 * (supabase/seed.sql: Dave and Priya, Louth Road, Cleethorpes extension, Yard & office).
 * The approval limits are examples, not Sojourn's real settings.
 */
export type Order = {
  id: string;
  title: string;
  /** The same item in French, for the French page */
  titleFr: string;
  /** In pounds */
  amount: number;
  requester: string;
  fulfilment: "delivery" | "collection";
  when: "tomorrow" | "friday" | "monday";
  po: string;
  site: string;
  supplier: string;
  /** Orders from the two-approval level need a second person after you */
  approvals: 1 | 2;
};

export const RULES = { autoBelow: 100, yourLimit: 6000, twoFrom: 5000 };

export const ORDERS: Order[] = [
  { id: "pipe", title: "Copper pipe 15mm ×20", titleFr: "Tuyau de cuivre ×20", amount: 186, requester: "Priya", fulfilment: "collection", when: "tomorrow", po: "SJ-0005", site: "Yard & office", supplier: "Plumb Center", approvals: 1 },
  { id: "boards", title: "Scaffold boards ×40", titleFr: "Planches d’échafaudage ×40", amount: 1240, requester: "Dave", fulfilment: "collection", when: "friday", po: "SJ-0002", site: "Louth Road", supplier: "Jewson", approvals: 1 },
  { id: "digger", title: "Mini digger hire (2 weeks)", titleFr: "Location de mini-pelle (2 semaines)", amount: 5400, requester: "Dave", fulfilment: "delivery", when: "monday", po: "SJ-0007", site: "Cleethorpes extension", supplier: "HSS Hire", approvals: 2 },
];

export type Decision = "approved" | "second" | "rejected" | "asked";
