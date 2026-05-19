"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

const LABEL: Record<Locale, string> = { da: "DA", en: "EN" };

export default function LocaleSwitcher() {
  const current = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = React.useTransition();

  const switchTo = (next: Locale) => {
    if (next === current) return;
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  };

  return (
    <div
      className="mono"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        fontSize: 11,
        color: "var(--ink-mute)",
        border: "1px solid var(--line-2)",
        borderRadius: 999,
        padding: "4px 10px",
        userSelect: "none",
        opacity: pending ? 0.6 : 1,
      }}
      role="group"
      aria-label="Language switcher"
    >
      {routing.locales.map((loc, i) => (
        <React.Fragment key={loc}>
          {i > 0 && <span style={{ opacity: 0.4 }}>/</span>}
          <button
            type="button"
            onClick={() => switchTo(loc)}
            disabled={pending}
            style={{
              background: "transparent",
              border: 0,
              font: "inherit",
              color: current === loc ? "var(--forest)" : "inherit",
              fontWeight: current === loc ? 600 : 400,
              cursor: pending ? "wait" : "pointer",
              padding: 0,
            }}
          >
            {LABEL[loc]}
          </button>
        </React.Fragment>
      ))}
    </div>
  );
}
