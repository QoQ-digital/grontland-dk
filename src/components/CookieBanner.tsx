"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const KEY = "gl-cookie-consent";

type Choice = "accepted" | "essential" | null;

export default function CookieBanner() {
  const t = useTranslations("cookies");
  const [choice, setChoice] = React.useState<Choice>("accepted");
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const saved = window.localStorage.getItem(KEY);
    setChoice(saved === "accepted" || saved === "essential" ? (saved as Choice) : null);
  }, []);

  const decide = (c: NonNullable<Choice>) => {
    window.localStorage.setItem(KEY, c);
    setChoice(c);
  };

  if (!mounted || choice) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      style={{
        position: "fixed",
        bottom: 16,
        left: 16,
        right: 16,
        zIndex: 50,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          pointerEvents: "auto",
          background: "var(--bg-deep)",
          color: "#D4DAD3",
          maxWidth: 720,
          width: "100%",
          padding: "20px 24px",
          borderRadius: 8,
          boxShadow: "var(--shadow-2)",
          display: "flex",
          gap: 24,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "1 1 320px", fontSize: 13, lineHeight: 1.55 }}>
          <div
            className="mono"
            style={{
              fontSize: 11,
              letterSpacing: "0.14em",
              color: "#7E9382",
              marginBottom: 6,
            }}
          >
            {t("eyebrow")}
          </div>
          {t.rich("body", {
            link: (chunks) => (
              <Link href="/legal/cookies" style={{ color: "#FBF9F4" }}>
                {chunks}
              </Link>
            ),
          })}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={() => decide("essential")}
            style={{
              background: "transparent",
              border: "1px solid #3D5A47",
              color: "#FBF9F4",
              borderRadius: 999,
              padding: "10px 16px",
              fontSize: 13,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            {t("essentialOnly")}
          </button>
          <button
            onClick={() => decide("accepted")}
            style={{
              background: "#FBF9F4",
              border: "1px solid #FBF9F4",
              color: "var(--forest)",
              borderRadius: 999,
              padding: "10px 16px",
              fontSize: 13,
              cursor: "pointer",
              fontWeight: 500,
              fontFamily: "inherit",
            }}
          >
            {t("acceptAll")}
          </button>
        </div>
      </div>
    </div>
  );
}
