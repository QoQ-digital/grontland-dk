import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { cases } from "@/lib/cases";

const BASE = "https://grontland.dk";

export default function sitemap(): MetadataRoute.Sitemap {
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
