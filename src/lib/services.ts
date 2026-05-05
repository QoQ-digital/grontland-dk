export type ServiceTone = "leaf" | "sand";

export type Service = {
  slug: string;
  n: string;
  t: string;
  desc: string;
  tone: ServiceTone;
  bullets: string[];
  hero: string;
  intro: string;
};

export const services: Service[] = [
  {
    slug: "renovation",
    n: "01",
    t: "Renovation",
    desc:
      "Full and partial refurbishment of apartments and homes — kitchens, bathrooms, floors, windows.",
    tone: "leaf",
    bullets: ["Apartments & condos", "Single-family homes", "Listed buildings"],
    hero: "renovation · finished kitchen",
    intro:
      "We treat each renovation as one continuous craft — survey, plan, execute, document. Our crews handle every trade, so detail and timeline stay in one pair of hands.",
  },
  {
    slug: "construction",
    n: "02",
    t: "Construction",
    desc:
      "New houses, summer cottages and major extensions — from foundation to handover.",
    tone: "sand",
    bullets: ["New builds", "Extensions & dormers", "Energy upgrades"],
    hero: "construction · new build",
    intro:
      "From foundation to keys: we handle drawings, permits, structure, services and finish. A single foreman owns each site, so the schedule never falls between trades.",
  },
  {
    slug: "landscaping",
    n: "03",
    t: "Landscaping",
    desc:
      "Garden design and execution — planting, paving, drainage and lighting that reads year-round.",
    tone: "leaf",
    bullets: ["Garden design", "Planting plans", "Paths & paving"],
    hero: "landscaping · courtyard garden",
    intro:
      "Our in-house landscape team designs and builds gardens that work in winter as well as in May — drainage, planting plans, paving and night lighting in one scope.",
  },
  {
    slug: "terraces",
    n: "04",
    t: "Terraces / Outdoor",
    desc:
      "Decks, pergolas, outdoor kitchens and seating that extend the living room outside.",
    tone: "sand",
    bullets: ["Wood & composite decks", "Pergolas & shade", "Outdoor kitchens"],
    hero: "terraces · pergola & deck",
    intro:
      "Outdoor rooms that survive Danish weather. We choose woods and details that age well and we install with the patience of an interior fit-out.",
  },
];

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug) ?? null;
