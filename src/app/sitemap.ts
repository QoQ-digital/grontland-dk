import type { MetadataRoute } from "next";
import { getCases, getPages, getPosts, getServices, getTags, safeStaticParams } from "@/lib/content";
import { routing } from "@/i18n/routing";

const BASE = "https://grontland.dk";

const localizedEntry = (
  path: string,
  lastModified: Date,
  changeFrequency: "weekly" | "monthly" | "yearly",
  priority: number,
) =>
  routing.locales.map((locale) => ({
    url: `${BASE}/${locale}${path}`,
    lastModified,
    changeFrequency,
    priority,
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `${BASE}/${l}${path}`]),
      ),
    },
  }));

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticPaths = ["", "/services", "/cases", "/blog", "/about", "/for-contractors", "/contacts", "/calculator"];
  const staticUrls = staticPaths.flatMap((path) =>
    localizedEntry(path, now, "monthly", path === "" ? 1 : 0.7),
  );

  const services = await safeStaticParams(() => getServices());
  const cases = await safeStaticParams(() => getCases());
  const { posts } = await getPosts("en", { limit: 1000 });
  const tags = await safeStaticParams(() => getTags());
  const pages = await safeStaticParams(() => getPages());

  const serviceUrls = services.flatMap((s) =>
    localizedEntry(`/services/${s.slug}`, now, "monthly", 0.6),
  );
  const caseUrls = cases.flatMap((c) =>
    localizedEntry(`/cases/${c.slug}`, now, "yearly", 0.5),
  );
  const postUrls = posts.flatMap((p) =>
    localizedEntry(
      `/blog/${p.slug}`,
      p.publishedAt ? new Date(p.publishedAt) : now,
      "monthly",
      0.6,
    ),
  );
  const tagUrls = tags.flatMap((t) =>
    localizedEntry(`/blog/tag/${t.slug}`, now, "weekly", 0.4),
  );
  const pageUrls = pages.flatMap((p) =>
    localizedEntry(`/pages/${p.slug}`, now, "monthly", 0.5),
  );

  return [...staticUrls, ...serviceUrls, ...caseUrls, ...postUrls, ...tagUrls, ...pageUrls];
}
