"use client";

import * as React from "react";
import { useTranslations } from "next-intl";

type Props = { variant?: "light" | "dark" };

export default function ResponseBadge({ variant = "light" }: Props) {
  const t = useTranslations("forms");
  const dark = variant === "dark";
  return (
    <div
      className="mono"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 14px",
        background: dark ? "rgba(255,255,255,0.08)" : "var(--leaf-tint)",
        border: "1px solid " + (dark ? "rgba(255,255,255,0.18)" : "var(--moss-soft)"),
        borderRadius: 999,
        fontSize: 12,
        letterSpacing: "0.06em",
        color: dark ? "#C4CDC7" : "var(--forest)",
        marginBottom: 14,
      }}
      role="note"
    >
      <span aria-hidden style={{ fontSize: 13 }}>⏱</span>
      {t("responsePromise")}
    </div>
  );
}
