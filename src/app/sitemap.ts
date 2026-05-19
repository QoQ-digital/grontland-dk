import type { MetadataRoute } from "next";
import { getCases, getServices, safeStaticParams } from "@/lib/content";

const BASE = "https://grontland.dk";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticUrls = [
    "",
    "/services",
    "/cases",
    "/about",
    "/for-contractors",
    "/contacts",
  ].map((path) => ({
    url: `${BASE}${path || "/"}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const services = await safeStaticParams(() => getServices());
  const cases = await safeStaticParams(() => getCases());

  const serviceUrls = services.map((s) => ({
    url: `${BASE}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const caseUrls = cases.map((c) => ({
    url: `${BASE}/cases/${c.slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticUrls, ...serviceUrls, ...caseUrls];
}
