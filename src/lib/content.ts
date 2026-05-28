import type { Where } from "payload";
import { getPayloadClient } from "./getPayload";
import type { RateMatrix } from "./calculator";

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

export type ServiceProcessStep = {
  number: string;
  title: string;
  description: string;
  imageLabel: string;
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
  process: ServiceProcessStep[];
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
  process: Array.isArray(doc.process)
    ? (doc.process as Array<Record<string, unknown>>).map((p) => ({
        number: (p.number as string) ?? "",
        title: (p.title as string) ?? "",
        description: (p.description as string) ?? "",
        imageLabel: (p.imageLabel as string) ?? "",
      }))
    : [],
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

// -------- Posts --------

export type MediaRef = { url?: string; alt?: string; width?: number; height?: number } | null;

export type TagView = { slug: string; name: string };

export type AuthorView = {
  id: string | number;
  name: string;
  role: string;
  bio: string;
  photo: MediaRef;
};

export type PostListView = {
  slug: string;
  title: string;
  excerpt: string;
  cover: MediaRef;
  author: AuthorView | null;
  tags: TagView[];
  publishedAt: string | null;
  readingTime: number;
};

export type PostFullView = PostListView & {
  body: unknown; // Lexical doc — rendered by LexicalRenderer
  seo?: { title?: string; description?: string; image?: MediaRef };
};

const mapMedia = (m: unknown): MediaRef => {
  if (!m || typeof m !== "object") return null;
  const d = m as { url?: string; alt?: string; width?: number; height?: number };
  if (!d.url) return null;
  return { url: d.url, alt: d.alt, width: d.width, height: d.height };
};

const mapAuthor = (a: unknown): AuthorView | null => {
  if (!a || typeof a !== "object") return null;
  const d = a as Record<string, unknown>;
  return {
    id: d.id as string | number,
    name: (d.name as string) ?? "",
    role: (d.role as string) ?? "",
    bio: (d.bio as string) ?? "",
    photo: mapMedia(d.photo),
  };
};

const mapTag = (t: unknown): TagView | null => {
  if (!t || typeof t !== "object") return null;
  const d = t as Record<string, unknown>;
  if (!d.slug) return null;
  return { slug: d.slug as string, name: (d.name as string) ?? "" };
};

const mapPostList = (doc: Record<string, unknown>): PostListView => ({
  slug: doc.slug as string,
  title: doc.title as string,
  excerpt: (doc.excerpt as string) ?? "",
  cover: mapMedia(doc.cover),
  author: mapAuthor(doc.author),
  tags: Array.isArray(doc.tags)
    ? (doc.tags as unknown[]).map(mapTag).filter((t): t is TagView => t !== null)
    : [],
  publishedAt: (doc.publishedAt as string) ?? null,
  readingTime: (doc.readingTime as number) ?? 1,
});

const mapPostFull = (doc: Record<string, unknown>): PostFullView => ({
  ...mapPostList(doc),
  body: doc.body,
  seo: doc.seo as PostFullView["seo"],
});

export type PostsPage = {
  posts: PostListView[];
  total: number;
  totalPages: number;
  page: number;
  pageSize: number;
};

export const POSTS_PER_PAGE = 12;

export const getPosts = async (
  locale: "da" | "en" = "en",
  opts: { page?: number; tagSlug?: string; limit?: number } = {},
): Promise<PostsPage> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const page = Math.max(1, opts.page ?? 1);
      const pageSize = opts.limit ?? POSTS_PER_PAGE;
      const baseWhere: Where = { _status: { equals: "published" } };
      let where: Where = baseWhere;
      if (opts.tagSlug) {
        const tags = await payload.find({
          collection: "tags",
          where: { slug: { equals: opts.tagSlug } },
          limit: 1,
          locale,
        });
        if (tags.totalDocs === 0)
          return { posts: [], total: 0, totalPages: 0, page, pageSize };
        where = { and: [baseWhere, { tags: { in: [tags.docs[0].id] } }] };
      }
      const result = await payload.find({
        collection: "posts",
        where,
        limit: pageSize,
        page,
        sort: "-publishedAt",
        locale,
        depth: 2,
      });
      return {
        posts: result.docs.map((d) => mapPostList(d as Record<string, unknown>)),
        total: result.totalDocs,
        totalPages: result.totalPages,
        page,
        pageSize,
      };
    },
    { posts: [], total: 0, totalPages: 0, page: opts.page ?? 1, pageSize: opts.limit ?? POSTS_PER_PAGE },
    "getPosts",
  );

export const getPost = async (
  slug: string,
  locale: "da" | "en" = "en",
): Promise<PostFullView | null> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const { docs } = await payload.find({
        collection: "posts",
        where: {
          and: [{ slug: { equals: slug } }, { _status: { equals: "published" } }],
        },
        limit: 1,
        locale,
        depth: 2,
      });
      if (docs.length === 0) return null;
      return mapPostFull(docs[0] as Record<string, unknown>);
    },
    null,
    `getPost(${slug})`,
  );

export const getRelatedPosts = async (
  post: Pick<PostListView, "slug" | "tags">,
  locale: "da" | "en" = "en",
  limit = 3,
): Promise<PostListView[]> =>
  safe(
    async () => {
      if (post.tags.length === 0) return [];
      const payload = await getPayloadClient();
      const tagSlugs = post.tags.map((t) => t.slug);
      const tagDocs = await payload.find({
        collection: "tags",
        where: { slug: { in: tagSlugs } },
        limit: 10,
        locale,
      });
      const tagIds = tagDocs.docs.map((t) => t.id);
      if (tagIds.length === 0) return [];
      const result = await payload.find({
        collection: "posts",
        where: {
          and: [
            { tags: { in: tagIds } },
            { slug: { not_equals: post.slug } },
            { _status: { equals: "published" } },
          ],
        },
        limit,
        sort: "-publishedAt",
        locale,
        depth: 2,
      });
      return result.docs.map((d) => mapPostList(d as Record<string, unknown>));
    },
    [],
    `getRelatedPosts(${post.slug})`,
  );

export const getCalculatorConfig = async (
  locale: "da" | "en" = "en",
): Promise<RateMatrix> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const doc = await payload.findGlobal({ slug: "calculator-config", locale });
      return doc as unknown as RateMatrix;
    },
    {},
    "getCalculatorConfig",
  );

// -------- Certificates --------

export type CertificateView = {
  id: string | number;
  title: string;
  issuer?: string;
  year?: string;
  file: MediaRef;
};

const mapCertificate = (doc: Record<string, unknown>): CertificateView => ({
  id: doc.id as string | number,
  title: (doc.title as string) ?? "",
  issuer: (doc.issuer as string) ?? undefined,
  year: (doc.year as string) ?? undefined,
  file: mapMedia(doc.file),
});

export const getCertificates = async (
  locale: "da" | "en" = "en",
): Promise<CertificateView[]> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const { docs } = await payload.find({
        collection: "certificates",
        limit: 100,
        sort: "-year",
        locale,
      });
      return docs.map((d) => mapCertificate(d as Record<string, unknown>));
    },
    [],
    "getCertificates",
  );

export type SiteSettingsView = {
  companyName: string;
  phone: string;
  emergencyPhone?: string;
  emergencyHours?: string;
  email: string;
  cvr?: string;
  authorizations: Array<{ label: string; number: string }>;
  memberships: Array<{ name: string; logo: MediaRef; url?: string }>;
  social: {
    instagram?: string;
    tiktok?: string;
    linkedin?: string;
    facebook?: string;
  };
};

const mapSiteSettings = (doc: Record<string, unknown>): SiteSettingsView => ({
  companyName: (doc.companyName as string) ?? "Grønt Land DK",
  phone: (doc.phone as string) ?? "",
  emergencyPhone: (doc.emergencyPhone as string) ?? undefined,
  emergencyHours: (doc.emergencyHours as string) ?? undefined,
  email: (doc.email as string) ?? "",
  cvr: (doc.cvr as string) ?? undefined,
  authorizations: Array.isArray(doc.authorizations)
    ? (doc.authorizations as Array<{ label: string; number: string }>)
    : [],
  memberships: Array.isArray(doc.memberships)
    ? (doc.memberships as Array<{ name: string; logo: unknown; url?: string }>).map((m) => ({
        name: m.name,
        logo: mapMedia(m.logo),
        url: m.url,
      }))
    : [],
  social: {
    instagram: (doc.social as { instagram?: string })?.instagram,
    tiktok: (doc.social as { tiktok?: string })?.tiktok,
    linkedin: (doc.social as { linkedin?: string })?.linkedin,
    facebook: (doc.social as { facebook?: string })?.facebook,
  },
});

export const getSiteSettings = async (
  locale: "da" | "en" = "en",
): Promise<SiteSettingsView> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const doc = await payload.findGlobal({ slug: "site-settings", locale });
      return mapSiteSettings(doc as Record<string, unknown>);
    },
    {
      companyName: "Grønt Land DK",
      phone: "",
      email: "",
      authorizations: [],
      memberships: [],
      social: {},
    },
    "getSiteSettings",
  );

export const getTags = async (locale: "da" | "en" = "en"): Promise<TagView[]> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const { docs } = await payload.find({
        collection: "tags",
        limit: 100,
        sort: "name",
        locale,
      });
      return docs
        .map((d) => mapTag(d as Record<string, unknown>))
        .filter((t): t is TagView => t !== null);
    },
    [],
    "getTags",
  );

// -------- Generic CMS pages --------

export type PageListView = {
  slug: string;
  title: string;
  summary: string;
};

export type PageFullView = PageListView & {
  body: unknown;
  seo?: { title?: string; description?: string; image?: MediaRef };
};

const mapPage = (doc: Record<string, unknown>): PageFullView => ({
  slug: doc.slug as string,
  title: (doc.title as string) ?? "",
  summary: (doc.summary as string) ?? "",
  body: doc.body,
  seo: doc.seo as PageFullView["seo"],
});

export const getPages = async (
  locale: "da" | "en" = "en",
): Promise<PageListView[]> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const { docs } = await payload.find({
        collection: "pages",
        where: { _status: { equals: "published" } },
        limit: 200,
        sort: "title",
        locale,
      });
      return docs.map((d) => ({
        slug: d.slug as string,
        title: (d.title as string) ?? "",
        summary: (d.summary as string) ?? "",
      }));
    },
    [],
    "getPages",
  );

export const getPage = async (
  slug: string,
  locale: "da" | "en" = "en",
): Promise<PageFullView | null> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const { docs } = await payload.find({
        collection: "pages",
        where: {
          and: [{ slug: { equals: slug } }, { _status: { equals: "published" } }],
        },
        limit: 1,
        locale,
      });
      if (docs.length === 0) return null;
      return mapPage(docs[0] as Record<string, unknown>);
    },
    null,
    `getPage(${slug})`,
  );

// -------- HomePage global (hero media subset) --------

export type HomePageHeroMedia = {
  image: MediaRef;
  video: MediaRef;
};

export const getHomePageHero = async (
  locale: "da" | "en" = "en",
): Promise<HomePageHeroMedia> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const doc = (await payload.findGlobal({ slug: "home-page", locale })) as Record<string, unknown>;
      const hero = (doc.hero as Record<string, unknown>) ?? {};
      return {
        image: mapMedia(hero.image),
        video: mapMedia(hero.video),
      };
    },
    { image: null, video: null },
    "getHomePageHero",
  );

// -------- Warranty global --------

export type WarrantyView = {
  headline: string;
  summary: string;
  lengthYears: number;
  covered: Array<{ title: string; description: string }>;
  notCovered: Array<{ title: string; description: string }>;
  body: unknown;
  seo?: { title?: string; description?: string; image?: MediaRef };
};

export const getWarranty = async (
  locale: "da" | "en" = "en",
): Promise<WarrantyView> =>
  safe(
    async () => {
      const payload = await getPayloadClient();
      const doc = (await payload.findGlobal({ slug: "warranty", locale })) as Record<string, unknown>;
      return {
        headline: (doc.headline as string) ?? "",
        summary: (doc.summary as string) ?? "",
        lengthYears: (doc.lengthYears as number) ?? 5,
        covered: Array.isArray(doc.covered)
          ? (doc.covered as Array<{ title: string; description: string }>)
          : [],
        notCovered: Array.isArray(doc.notCovered)
          ? (doc.notCovered as Array<{ title: string; description: string }>)
          : [],
        body: doc.body,
        seo: doc.seo as WarrantyView["seo"],
      };
    },
    {
      headline: "",
      summary: "",
      lengthYears: 5,
      covered: [],
      notCovered: [],
      body: null,
      seo: undefined,
    },
    "getWarranty",
  );
