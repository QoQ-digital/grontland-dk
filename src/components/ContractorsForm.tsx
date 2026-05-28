"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Container, Display, Button } from "./atoms";
import ResponseBadge from "./ResponseBadge";

const inp: React.CSSProperties = {
  width: "100%",
  padding: "14px 16px",
  border: "1px solid #3D5A47",
  borderRadius: 4,
  background: "#23302A",
  fontFamily: "inherit",
  fontSize: 14,
  outline: 0,
  color: "#FBF9F4",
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

export default function ContractorsForm() {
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
      email: String(fd.get("email") ?? ""),
      companyName: String(fd.get("company") ?? ""),
      companyUrl: String(fd.get("companyUrl") ?? ""),
      message: String(fd.get("message") ?? ""),
      cooperationType: String(fd.get("cooperationType") ?? "contractor"),
      consent: fd.get("gdpr") === "on",
      honeypot: String(fd.get("_hp_url") ?? ""),
      locale,
    };
    try {
      const res = await fetch("/api/contractors", {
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

  return (
    <section
      style={{
        background: "var(--forest)",
        color: "#FBF9F4",
        padding: "100px 40px",
      }}
      className="gl-padding-x"
    >
      <Container max={1100}>
        <div
          className="gl-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          <div>
            <div
              className="mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.14em",
                color: "#9FAFA4",
              }}
            >
              {locale === "da" ? "↘ START ET SAMARBEJDE" : "↘ START A COLLABORATION"}
            </div>
            <Display size={56} style={{ marginTop: 16, color: "#FBF9F4" }}>
              {locale === "da" ? (
                <>
                  Send tegningerne.
                  <br /> Vi <em>læser dem</em>.
                </>
              ) : (
                <>
                  Send the drawings.
                  <br /> We&apos;ll <em>read them</em>.
                </>
              )}
            </Display>
            <p style={{ marginTop: 20, fontSize: 16, color: "#C4CDC7", lineHeight: 1.55, maxWidth: 380 }}>
              {locale === "da"
                ? "Vi vender tilbage inden for 48 timer med en feasibility-note og et budgetinterval. NDA på anmodning."
                : "We respond within 48 hours with a feasibility note and a budget range, NDA on request."}
            </p>
          </div>
          {state === "ok" ? (
            <div
              role="status"
              style={{
                padding: 24,
                background: "#23302A",
                border: "1px solid #3D5A47",
                borderRadius: 8,
                color: "#FBF9F4",
              }}
            >
              <div className="serif" style={{ fontSize: 22, marginBottom: 6, fontWeight: 400 }}>
                {t("thankYou")}
              </div>
              <div style={{ fontSize: 14, color: "#C4CDC7" }}>{t("willRespond")}</div>
            </div>
          ) : (
            <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <input
                tabIndex={-1}
                autoComplete="off"
                name="_hp_url"
                type="text"
                aria-hidden="true"
                style={honeypotStyle}
              />
              <ResponseBadge variant="dark" />
              <input
                name="company"
                required
                style={inp}
                placeholder={locale === "da" ? "Studio / virksomhed" : "Studio / company"}
              />
              <input
                name="companyUrl"
                style={inp}
                placeholder={locale === "da" ? "Hjemmeside (valgfri)" : "Website (optional)"}
              />
              <input
                name="name"
                required
                style={inp}
                placeholder={locale === "da" ? "Kontaktperson" : "Contact name"}
              />
              <input
                name="email"
                type="email"
                required
                style={inp}
                placeholder={t("email")}
              />
              <textarea
                name="message"
                rows={3}
                style={{ ...inp, fontFamily: "inherit", resize: "vertical" }}
                placeholder={
                  locale === "da"
                    ? "Projekt-type, lokation, tidsplan…"
                    : "Project type, location, timeline…"
                }
              />
              <label
                style={{
                  display: "flex",
                  gap: 10,
                  fontSize: 12,
                  color: "#C4CDC7",
                }}
              >
                <input type="checkbox" name="gdpr" required />
                <span>
                  {t.rich("consent", {
                    policyLink: (chunks) => (
                      <a href={`/${locale}/legal/privacy`} style={{ color: "#FBF9F4" }}>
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
                  style={{
                    alignSelf: "flex-start",
                    background: "#FBF9F4",
                    color: "var(--forest)",
                    border: "1px solid #FBF9F4",
                    marginTop: 6,
                    opacity: state === "sending" ? 0.7 : 1,
                  }}
                >
                  {state === "sending" ? t("send") + "…" : t("send")}
                </Button>
                {state === "error" && (
                  <span className="mono" style={{ fontSize: 12, color: "#E8B7A0" }}>
                    {errorMsg || "Submit failed"}
                  </span>
                )}
              </div>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
