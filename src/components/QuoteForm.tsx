"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "./atoms";
import ResponseBadge from "./ResponseBadge";

const inp: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  border: "1px solid var(--line-2)",
  borderRadius: 4,
  background: "var(--bg-card)",
  fontFamily: "inherit",
  fontSize: 14,
  outline: 0,
  color: "var(--ink)",
};

const honeypotStyle: React.CSSProperties = {
  position: "absolute",
  left: -10000,
  top: "auto",
  width: 1,
  height: 1,
  overflow: "hidden",
};

const TYPES = ["renovation", "construction", "landscaping", "terraces"] as const;
type ServiceType = (typeof TYPES)[number];

type State = "idle" | "sending" | "ok" | "error";

export default function QuoteForm() {
  const t = useTranslations("forms");
  const tCalc = useTranslations("calculator.types");
  const locale = useLocale() as "da" | "en";
  const [type, setType] = React.useState<ServiceType>("renovation");
  const [state, setState] = React.useState<State>("idle");
  const [errorMsg, setErrorMsg] = React.useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    setErrorMsg("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      message: String(fd.get("message") ?? ""),
      serviceInterest: type,
      consent: fd.get("gdpr") === "on",
      honeypot: String(fd.get("_hp_url") ?? ""),
      locale,
    };
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? `HTTP ${res.status}`);
      }
      setState("ok");
      form.reset();
    } catch (err) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Submit failed");
    }
  };

  if (state === "ok") {
    return (
      <div
        role="status"
        style={{
          padding: 32,
          background: "var(--leaf-tint)",
          border: "1px solid var(--moss-soft)",
          borderRadius: 8,
        }}
      >
        <div className="serif" style={{ fontSize: 24, marginBottom: 6, fontWeight: 400 }}>
          {t("thankYou")}
        </div>
        <div style={{ fontSize: 14, color: "var(--ink-body)" }}>{t("willRespond")}</div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      style={{
        background: "var(--bg-elev)",
        border: "1px solid var(--line)",
        padding: 32,
        borderRadius: 8,
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      <input
        tabIndex={-1}
        autoComplete="off"
        name="_hp_url"
        type="text"
        aria-hidden="true"
        style={honeypotStyle}
      />
      <ResponseBadge />
      <div
        className="mono"
        style={{ fontSize: 11, letterSpacing: "0.1em", color: "var(--forest)" }}
      >
        01 — {t("service").toUpperCase()}
      </div>
      <div
        className="gl-grid-4"
        style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}
      >
        {TYPES.map((option) => (
          <label
            key={option}
            style={{
              padding: "12px 10px",
              textAlign: "center",
              fontSize: 13,
              border: "1px solid var(--line-2)",
              borderRadius: 4,
              cursor: "pointer",
              background: option === type ? "var(--forest)" : "var(--bg-card)",
              color: option === type ? "#FBF9F4" : "var(--ink)",
              userSelect: "none",
            }}
          >
            <input
              type="radio"
              name="type-radio"
              value={option}
              checked={option === type}
              onChange={() => setType(option)}
              style={{ display: "none" }}
            />
            {tCalc(option)}
          </label>
        ))}
      </div>

      <div
        className="gl-grid-2"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
      >
        <input name="name" required style={inp} placeholder={t("fullName")} autoComplete="name" />
        <input name="phone" required style={inp} placeholder={t("phone")} autoComplete="tel" />
      </div>
      <textarea
        name="message"
        rows={3}
        style={{ ...inp, resize: "vertical", fontFamily: "inherit" }}
        placeholder={t("message")}
      />
      <label style={{ display: "flex", gap: 10, fontSize: 12, color: "var(--ink-body)" }}>
        <input type="checkbox" name="gdpr" required />
        <span>
          {t.rich("consent", {
            policyLink: (chunks) => (
              <a href={`/${locale}/legal/privacy`} style={{ color: "var(--forest)" }}>
                {chunks}
              </a>
            ),
          })}
        </span>
      </label>
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <Button
          type="submit"
          size="lg"
          style={{ alignSelf: "flex-start", opacity: state === "sending" ? 0.7 : 1 }}
        >
          {state === "sending" ? t("send") + "…" : t("send")}
        </Button>
        {state === "error" && (
          <span className="mono" style={{ fontSize: 12, color: "var(--clay)" }}>
            {errorMsg || "Submit failed"}
          </span>
        )}
      </div>
    </form>
  );
}
