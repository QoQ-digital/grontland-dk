export type Tone = "leaf" | "sand";

export type Case = {
  slug: string;
  t: string;
  loc: string;
  cat: "Renovation" | "Construction" | "Landscaping" | "Terraces";
  type: "Apartment" | "House" | "Commercial" | "Garden";
  year: string;
  area: string;
  tone: Tone;
  brief: string;
  approach: string;
  result: string;
  facts: Array<[string, string]>;
  intro: string;
  quote: string;
  quoteBy: string;
};

export const cases: Case[] = [
  {
    slug: "townhouse-osterbro",
    t: "Townhouse refurbishment",
    loc: "Østerbro · Copenhagen",
    cat: "Renovation",
    type: "House",
    year: "2025",
    area: "186 m²",
    tone: "leaf",
    intro:
      "A four-storey 1908 townhouse, brought back without losing its memory. Original oak floors restored, kitchen rebuilt around a single window, garden re-planted for year-round green.",
    brief:
      "Modernise without erasing the building's quiet century. Add a working family kitchen, sound insulation between floors, and a garden that reads from the parlour window all year.",
    approach:
      "We worked one floor at a time, with a single foreman across all trades. Original oak was salvaged and re-laid; new joinery copies the cornice profiles found behind plaster.",
    result:
      "Delivered in 14 weeks, on budget. Energy rating moved from D to B. The owners moved back four days before Christmas, on the date promised at week one.",
    facts: [
      ["Year", "2025"],
      ["Area", "186 m²"],
      ["Duration", "14 weeks"],
      ["Trades", "9"],
      ["Architect", "Studio Vej"],
      ["Photographer", "M. Berg"],
    ],
    quote:
      "They handed us the keys on the date written in the contract. After eleven months of looking at builders, I want everyone to know that's still possible.",
    quoteBy: "Maria & Anders L.  ·  Owner  ·  Østerbro",
  },
  {
    slug: "summer-cottage-tisvilde",
    t: "Summer cottage extension",
    loc: "Tisvilde",
    cat: "Construction",
    type: "House",
    year: "2025",
    area: "92 m²",
    tone: "sand",
    intro:
      "A 1970s summer cottage, gently doubled. New volume in tarred pine, original cottage left untouched on the inside.",
    brief:
      "Add a winter-tight wing without changing the relationship with the dunes — preserve the views, keep the original hut as it is.",
    approach:
      "We dropped a low, dark-stained pine volume to the north, leaving the south façade as it was. Continuous insulation, triple-glazed windows, ground-source heat pump.",
    result:
      "92 m² added in one summer between two seasons of rentals. Energy rating B, no visible footprint from the beach side.",
    facts: [
      ["Year", "2025"],
      ["Area", "92 m²"],
      ["Duration", "9 weeks"],
      ["Trades", "6"],
      ["Architect", "In-house"],
      ["Photographer", "S. Lind"],
    ],
    quote:
      "Three generations have come back since. Nobody has noticed where the old ends and the new begins — which is exactly what we wanted.",
    quoteBy: "Eva H.  ·  Owner  ·  Tisvilde",
  },
  {
    slug: "courtyard-frederiksberg",
    t: "Courtyard garden",
    loc: "Frederiksberg",
    cat: "Landscaping",
    type: "Garden",
    year: "2024",
    area: "320 m²",
    tone: "leaf",
    intro:
      "A shared courtyard turned into a year-round garden for 24 households, with rain beds and quiet seating.",
    brief:
      "Replace the asphalt with planted ground that handles Copenhagen's heavy rain and reads green even in February.",
    approach:
      "Permeable paving, three rain beds, evergreen structure with seasonal interest, timber benches built around existing maples.",
    result:
      "All 24 households now use the courtyard daily. Stormwater stays on site; the building's insurance reduced its risk class.",
    facts: [
      ["Year", "2024"],
      ["Area", "320 m²"],
      ["Duration", "11 weeks"],
      ["Trades", "5"],
      ["Designer", "In-house"],
      ["Photographer", "M. Berg"],
    ],
    quote:
      "The first thing children ask in the morning is whether they can go to the garden. That has never happened in this courtyard before.",
    quoteBy: "Resident board  ·  Frederiksberg",
  },
  {
    slug: "loft-norrebro",
    t: "Loft apartment, full renovation",
    loc: "Nørrebro",
    cat: "Renovation",
    type: "Apartment",
    year: "2024",
    area: "104 m²",
    tone: "sand",
    intro:
      "A 1930s loft brought back to one open volume — pine ceilings cleaned, kitchen rebuilt, light pulled deep into the plan.",
    brief:
      "Open up the partitions a previous renovation left behind. Bring north light into the kitchen.",
    approach:
      "Removed all post-war walls, added a single steel beam, exposed the original pine. New solid-wood kitchen built off-site.",
    result:
      "104 m² that feels like 140. Owners back in 9 weeks, on the budget the survey produced.",
    facts: [
      ["Year", "2024"],
      ["Area", "104 m²"],
      ["Duration", "9 weeks"],
      ["Trades", "7"],
      ["Architect", "Studio Vej"],
      ["Photographer", "S. Lind"],
    ],
    quote:
      "Every visitor asks how the ceiling became the ceiling again.",
    quoteBy: "Frederik J.  ·  Owner  ·  Nørrebro",
  },
  {
    slug: "office-vesterbro",
    t: "Office headquarters interior",
    loc: "Vesterbro",
    cat: "Renovation",
    type: "Commercial",
    year: "2024",
    area: "640 m²",
    tone: "leaf",
    intro:
      "640 m² of office reshaped around acoustic comfort and daylight, on a tight 8-week summer window.",
    brief:
      "Convert a former sample warehouse into a working HQ for 60 people, ready by the autumn return.",
    approach:
      "Modular acoustic ceilings, bespoke joinery, three meeting rooms with full audio isolation, a lunch kitchen visible from the entrance.",
    result:
      "Completed in 8 weeks. Reverb time reduced from 1.4 s to 0.4 s. Everyone moved in on the planned Monday.",
    facts: [
      ["Year", "2024"],
      ["Area", "640 m²"],
      ["Duration", "8 weeks"],
      ["Trades", "11"],
      ["Architect", "Holm & Berg arkitekter"],
      ["Photographer", "M. Berg"],
    ],
    quote: "We had calls on day one. That doesn't happen, except it did.",
    quoteBy: "CEO  ·  Vesterbro HQ",
  },
  {
    slug: "pergola-hellerup",
    t: "Pergola & outdoor kitchen",
    loc: "Hellerup",
    cat: "Terraces",
    type: "Garden",
    year: "2024",
    area: "48 m²",
    tone: "sand",
    intro:
      "A black-stained pergola over a stone-floored outdoor kitchen — built to last twenty winters.",
    brief: "An outdoor room to use from May to October without compromise.",
    approach:
      "Heavy oak structure on bronze shoes, granite floor, gas grill and woodfired oven, integrated lighting.",
    result:
      "Used three to four nights a week. The grill has been on at -2°C in March.",
    facts: [
      ["Year", "2024"],
      ["Area", "48 m²"],
      ["Duration", "5 weeks"],
      ["Trades", "4"],
      ["Architect", "In-house"],
      ["Photographer", "S. Lind"],
    ],
    quote: "The grill has changed the way we host. Everyone else now wants one.",
    quoteBy: "Anne T.  ·  Owner  ·  Hellerup",
  },
  {
    slug: "listed-building-indre-by",
    t: "Listed building restoration",
    loc: "Indre By",
    cat: "Renovation",
    type: "Apartment",
    year: "2023",
    area: "138 m²",
    tone: "leaf",
    intro:
      "A protected 1790s apartment, restored under heritage supervision — kalk paint, lime plaster, hand-planed pine.",
    brief: "Restore without modernising. Bring the apartment back to its 1820s state where possible.",
    approach: "Lime plaster, kalk paint, hand-planed pine floors. Heritage office on site every two weeks.",
    result: "Approved restoration, modern services hidden behind heritage finishes.",
    facts: [
      ["Year", "2023"],
      ["Area", "138 m²"],
      ["Duration", "16 weeks"],
      ["Trades", "8"],
      ["Architect", "Heritage office"],
      ["Photographer", "M. Berg"],
    ],
    quote: "The building feels three centuries old, in the best way. That was the whole brief.",
    quoteBy: "Owner  ·  Indre By",
  },
  {
    slug: "detached-holte",
    t: "Detached new build",
    loc: "Holte",
    cat: "Construction",
    type: "House",
    year: "2023",
    area: "245 m²",
    tone: "sand",
    intro:
      "A 245 m² detached house in tarred pine and brick, built on a tricky sloped plot in Holte.",
    brief: "A family house on a 12-degree slope, with a workshop beneath the living floor.",
    approach: "Cast-in-place foundation, tarred pine cladding, a workshop dug into the slope, ground-source heating.",
    result: "Delivered in 11 months. Energy rating A.",
    facts: [
      ["Year", "2023"],
      ["Area", "245 m²"],
      ["Duration", "11 months"],
      ["Trades", "14"],
      ["Architect", "Nord Bygg ApS"],
      ["Photographer", "S. Lind"],
    ],
    quote: "The slope made it complicated. They made it look easy.",
    quoteBy: "Owner  ·  Holte",
  },
];

export const getCase = (slug: string) =>
  cases.find((c) => c.slug === slug) ?? null;
