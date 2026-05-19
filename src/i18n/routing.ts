import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["da", "en"] as const,
  defaultLocale: "da",
  localePrefix: "always",
  localeDetection: true,
});

export type Locale = (typeof routing.locales)[number];
