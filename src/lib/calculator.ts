/**
 * Pure calculator logic — given the user's answers and the rate matrix
 * loaded from Payload's CalculatorConfig global, return an indicative
 * DKK price range. No I/O, no side effects: easy to test, easy to run
 * both client- and server-side.
 *
 * The architecture document (section 6.10) is the source of truth for
 * the matrix shape; this module is just the math.
 */

export const WORK_TYPES = ["renovation", "construction", "landscaping", "terraces"] as const;
export type WorkType = (typeof WORK_TYPES)[number];

export const RENOVATION_KINDS = ["apartment", "house", "commercial"] as const;
export type RenovationKind = (typeof RENOVATION_KINDS)[number];

export const RENOVATION_SCOPES = ["cosmetic", "standard", "premium"] as const;
export type RenovationScope = (typeof RENOVATION_SCOPES)[number];

export const CONSTRUCTION_KINDS = ["extension", "newBuild", "summerCottage", "workshop"] as const;
export type ConstructionKind = (typeof CONSTRUCTION_KINDS)[number];

export const LANDSCAPING_KINDS = ["lawnAndPlanting", "paving", "drainage", "fullDesign"] as const;
export type LandscapingKind = (typeof LANDSCAPING_KINDS)[number];

export const TERRACE_KINDS = [
  "deckThermowood",
  "deckComposite",
  "terraceStone",
  "pergola",
  "outdoorKitchen",
] as const;
export type TerraceKind = (typeof TERRACE_KINDS)[number];

// Pergola and outdoor kitchen are quoted as a flat range, not by m².
export const FLAT_TERRACE_KINDS: ReadonlySet<TerraceKind> = new Set([
  "pergola",
  "outdoorKitchen",
]);

export const STOREY_KEYS = ["one", "two", "threePlus"] as const;
export type StoreyKey = (typeof STOREY_KEYS)[number];

export const URGENCY_KEYS = ["asap", "oneToThreeMonths", "later"] as const;
export type UrgencyKey = (typeof URGENCY_KEYS)[number];

export type CalculatorAnswers = {
  type: WorkType;
  area?: number;
  storey?: StoreyKey;
  urgency?: UrgencyKey;
  renovationKind?: RenovationKind;
  renovationScope?: RenovationScope;
  constructionKind?: ConstructionKind;
  landscapingKind?: LandscapingKind;
  terraceKind?: TerraceKind;
};

export type Range = { min: number; max: number };

export type RateMatrix = {
  renovation?: Partial<Record<RenovationKind, Partial<Record<RenovationScope, Range>>>>;
  construction?: Partial<Record<ConstructionKind, Range>>;
  landscaping?: Partial<Record<LandscapingKind, Range>>;
  terraces?: Partial<Record<TerraceKind, Range>>;
  modifiers?: {
    storey?: Partial<Record<StoreyKey, number>>;
    urgency?: Partial<Record<UrgencyKey, number>>;
  };
  roundingDkk?: number;
  disclaimer?: string;
  rangeNote?: string;
};

const roundTo = (value: number, step: number) =>
  step > 0 ? Math.round(value / step) * step : Math.round(value);

const pickRate = (answers: CalculatorAnswers, config: RateMatrix): Range | null => {
  switch (answers.type) {
    case "renovation":
      if (!answers.renovationKind || !answers.renovationScope) return null;
      return config.renovation?.[answers.renovationKind]?.[answers.renovationScope] ?? null;
    case "construction":
      if (!answers.constructionKind) return null;
      return config.construction?.[answers.constructionKind] ?? null;
    case "landscaping":
      if (!answers.landscapingKind) return null;
      return config.landscaping?.[answers.landscapingKind] ?? null;
    case "terraces":
      if (!answers.terraceKind) return null;
      return config.terraces?.[answers.terraceKind] ?? null;
  }
};

const isFlatPrice = (answers: CalculatorAnswers): boolean =>
  answers.type === "terraces" &&
  !!answers.terraceKind &&
  FLAT_TERRACE_KINDS.has(answers.terraceKind);

const storeyAppliesTo = (type: WorkType): boolean =>
  type === "renovation" || type === "construction";

export const calculateRange = (
  answers: CalculatorAnswers,
  config: RateMatrix,
): Range | null => {
  const rate = pickRate(answers, config);
  if (!rate) return null;

  const flat = isFlatPrice(answers);

  if (!flat) {
    if (!answers.area || answers.area <= 0) return null;
  }

  const storeyMult =
    storeyAppliesTo(answers.type) && answers.storey
      ? config.modifiers?.storey?.[answers.storey] ?? 1
      : 1;
  const urgencyMult = answers.urgency
    ? config.modifiers?.urgency?.[answers.urgency] ?? 1
    : 1;

  const baseFactor = flat ? 1 : answers.area!;
  const min = rate.min * baseFactor * storeyMult * urgencyMult;
  const max = rate.max * baseFactor * storeyMult * urgencyMult;

  const step = config.roundingDkk ?? 5000;
  return { min: roundTo(min, step), max: roundTo(max, step) };
};

export const formatDkk = (n: number, locale: "da" | "en"): string => {
  try {
    return new Intl.NumberFormat(locale === "da" ? "da-DK" : "en-GB", {
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    return n.toLocaleString();
  }
};
