import type { MetadataRoute } from "next";
import { getCases, getServices, safeStaticParams } from "@/lib/content";
import { routing } from "@/i18n/routing";

const BASE = "https://grontland.dk";

const localizedEntry = (
  path: string,
  lastModified: Date,
  changeFrequency: "monthly" | "yearly",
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
  const staticPaths = ["", "/services", "/cases", "/about", "/for-contractors", "/contacts"];
  const staticUrls = staticPaths.flatMap((path) =>
    localizedEntry(path, now, "monthly", path === "" ? 1 : 0.7),
  );

  const services = await safeStaticParams(() => getServices());
  const cases = await safeStaticParams(() => getCases());

  const serviceUrls = services.flatMap((s) =>
    localizedEntry(`/services/${s.slug}`, now, "monthly", 0.6),
  );
  const caseUrls = cases.flatMap((c) =>
    localizedEntry(`/cases/${c.slug}`, now, "yearly", 0.5),
  );

  return [...staticUrls, ...serviceUrls, ...caseUrls];
}
