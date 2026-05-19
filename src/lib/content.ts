import { getPayloadClient } from "./getPayload";

export type Tone = "leaf" | "sand";

export type CaseView = {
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

export type ServiceView = {
  slug: string;
  n: string;
  t: string;
  desc: string;
  tone: Tone;
  bullets: string[];
  hero: string;
  intro: string;
};

const cap = <T extends string>(s: T) =>
  ((s ? s.charAt(0).toUpperCase() + s.slice(1) : "") as Capitalize<T>);

const extractText = (lexical: unknown): string => {
  if (!lexical || typeof lexical !== "object") return "";
  const root = (lexical as { root?: unknown }).root;
  if (!root || typeof root !== "object") return "";
  const walk = (node: unknown): string => {
    if (!node || typeof node !== "object") return "";
    const n = node as { text?: string; children?: unknown[]; type?: string };
    if (typeof n.text === "string") return n.text;
    const children = Array.isArray(n.children) ? n.children.map(walk).join("") : "";
    if (n.type === "paragraph") return children + "\n\n";
    return children;
  };
  return walk(root).trim();
};

const mapService = (doc: Record<string, unknown>): ServiceView => ({
  slug: doc.slug as string,
  n: (doc.number as string) ?? "00",
  t: doc.title as string,
  desc: (doc.summary as string) ?? "",
  tone: (doc.tone as Tone) ?? "leaf",
  bullets: Array.isArray(doc.bullets)
    ? (doc.bullets as Array<{ text: string }>).map((b) => b.text)
    : [],
  hero: (doc.heroLabel as string) ?? `${doc.title} · sample work`,
  intro: (doc.intro as string) ?? "",
});

const mapCase = (doc: Record<string, unknown>): CaseView => ({
  slug: doc.slug as string,
  t: doc.title as string,
  loc: doc.location as string,
  cat: cap(doc.category as "renovation" | "construction" | "landscaping" | "terraces"),
  type: cap(doc.projectType as "apartment" | "house" | "commercial" | "garden"),
  year: doc.year as string,
  area: doc.area as string,
  tone: (doc.tone as Tone) ?? "leaf",
  brief: extractText(doc.brief),
  approach: extractText(doc.approach),
  result: extractText(doc.result),
  facts: Array.isArray(doc.facts)
    ? (doc.facts as Array<{ key: string; value: string }>).map((f) => [f.key, f.value])
    : [],
  intro: (doc.intro as string) ?? "",
  quote: (doc.quote as string) ?? "",
  quoteBy: (doc.quoteBy as string) ?? "",
});

const safe = async <T>(loader: () => Promise<T>, fallback: T, label: string): Promise<T> => {
  try {
    return await loader();
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`[content] ${label} failed (${msg.slice(0, 120)}); falling back`);
    return fallback;
  }
};

export const getServices = async (locale: "da" | "en" = "en"): Promise<ServiceView[]> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const { docs } = await payload.find({
        collection: "services",
        limit: 100,
        sort: "order",
        locale,
      });
      return docs.map((d) => mapService(d as Record<string, unknown>));
    },
    [],
    "getServices",
  );

export const getService = async (
  slug: string,
  locale: "da" | "en" = "en",
): Promise<ServiceView | null> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const { docs } = await payload.find({
        collection: "services",
        where: { slug: { equals: slug } },
        limit: 1,
        locale,
      });
      if (docs.length === 0) return null;
      return mapService(docs[0] as Record<string, unknown>);
    },
    null,
    `getService(${slug})`,
  );

export const getCases = async (locale: "da" | "en" = "en"): Promise<CaseView[]> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const { docs } = await payload.find({
        collection: "cases",
        limit: 100,
        sort: "-year",
        locale,
      });
      return docs.map((d) => mapCase(d as Record<string, unknown>));
    },
    [],
    "getCases",
  );

export const getCase = async (
  slug: string,
  locale: "da" | "en" = "en",
): Promise<CaseView | null> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const { docs } = await payload.find({
        collection: "cases",
        where: { slug: { equals: slug } },
        limit: 1,
        locale,
      });
      if (docs.length === 0) return null;
      return mapCase(docs[0] as Record<string, unknown>);
    },
    null,
    `getCase(${slug})`,
  );

export const safeStaticParams = async <T>(loader: () => Promise<T[]>): Promise<T[]> =>
  safe(loader, [], "generateStaticParams");
