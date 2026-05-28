"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "./atoms";
import ResponseBadge from "./ResponseBadge";

const inp: React.CSSProperties = {
  width: "100%",
  padding: "13px 16px",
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

type State = "idle" | "sending" | "ok" | "error";

export default function ContactForm() {
  const t = useTranslations("forms");
  const locale = useLocale() as "da" | "en";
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
      email: String(fd.get("email") ?? ""),
      serviceInterest: String(fd.get("audience") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("gdpr") === "on",
      honeypot: String(fd.get("_hp_url") ?? ""),
      locale,
    };
    try {
      const res = await fetch("/api/contact", {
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
          padding: 24,
          background: "var(--leaf-tint)",
          border: "1px solid var(--moss-soft)",
          borderRadius: 8,
        }}
      >
        <div className="serif" style={{ fontSize: 22, marginBottom: 6, fontWeight: 400 }}>
          {t("thankYou")}
        </div>
        <div style={{ fontSize: 14, color: "var(--ink-body)" }}>{t("willRespond")}</div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <ResponseBadge />
      <input
        tabIndex={-1}
        autoComplete="off"
        name="_hp_url"
        type="text"
        aria-hidden="true"
        style={honeypotStyle}
      />
      <div
        className="gl-grid-2"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
      >
        <input name="name" required style={inp} placeholder={t("fullName")} autoComplete="name" />
        <input name="phone" style={inp} placeholder={t("phone")} autoComplete="tel" />
      </div>
      <input
        name="email"
        type="email"
        required
        style={inp}
        placeholder={t("email")}
        autoComplete="email"
      />
      <select name="audience" style={{ ...inp, appearance: "auto" }} defaultValue="private">
        <option value="private">
          {locale === "da" ? "Jeg er privatperson" : "I'm a private client"}
        </option>
        <option value="business">
          {locale === "da" ? "Jeg er developer / virksomhed" : "I'm a developer / business"}
        </option>
        <option value="architect">
          {locale === "da" ? "Jeg er arkitekt / studio" : "I'm an architect / studio"}
        </option>
        <option value="other">{locale === "da" ? "Andet" : "Other"}</option>
      </select>
      <textarea
        name="message"
        rows={4}
        required
        style={{ ...inp, fontFamily: "inherit", resize: "vertical" }}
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
          style={{ alignSelf: "flex-start", marginTop: 6, opacity: state === "sending" ? 0.7 : 1 }}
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
