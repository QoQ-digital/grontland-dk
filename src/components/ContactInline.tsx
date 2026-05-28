"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Container, Display, Eyebrow, Button } from "./atoms";
import ResponseBadge from "./ResponseBadge";

const inp: React.CSSProperties = {
  width: "100%",
  padding: "14px 16px",
  border: "1px solid var(--moss-soft)",
  borderRadius: 4,
  background: "#FBF9F4",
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

type Props = { serviceLabel: string };

type State = "idle" | "sending" | "ok" | "error";

const looksLikeEmail = (v: string) => /@/.test(v);

export default function ContactInline({ serviceLabel }: Props) {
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
    const contact = String(fd.get("contact") ?? "").trim();
    const payload = {
      name: String(fd.get("name") ?? ""),
      phone: looksLikeEmail(contact) ? undefined : contact,
      email: looksLikeEmail(contact) ? contact : undefined,
      message: String(fd.get("message") ?? ""),
      serviceInterest: serviceLabel,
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

  return (
    <section
      style={{
        background: "var(--leaf-tint)",
        borderTop: "1px solid var(--moss-soft)",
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
            <Eyebrow num="↘">
              {locale === "da"
                ? `Start ${serviceLabel.toLowerCase()}-projektet`
                : `Start a ${serviceLabel.toLowerCase()}`}
            </Eyebrow>
            <Display size={56} style={{ marginTop: 16 }}>
              {locale === "da" ? (
                <>
                  Fortæl os om
                  <br /> <em>rummet</em>.
                </>
              ) : (
                <>
                  Tell us about
                  <br /> the <em>space</em>.
                </>
              )}
            </Display>
            <p
              style={{
                marginTop: 20,
                fontSize: 16,
                color: "var(--ink-body)",
                lineHeight: 1.55,
                maxWidth: 380,
              }}
            >
              {locale === "da"
                ? "Vi vender tilbage inden for 24 timer med et første interval og næste skridt."
                : "We'll come back within 24 hours with a first range and the next step."}
            </p>
          </div>
          {state === "ok" ? (
            <div
              role="status"
              style={{
                padding: 24,
                background: "var(--bg-card)",
                border: "1px solid var(--moss-soft)",
                borderRadius: 8,
              }}
            >
              <div className="serif" style={{ fontSize: 22, marginBottom: 6, fontWeight: 400 }}>
                {t("thankYou")}
              </div>
              <div style={{ fontSize: 14, color: "var(--ink-body)" }}>{t("willRespond")}</div>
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
              <ResponseBadge />
              <input name="name" required style={inp} placeholder={t("fullName")} />
              <input
                name="contact"
                required
                style={inp}
                placeholder={`${t("phone")} / ${t("email")}`}
              />
              <textarea
                name="message"
                rows={3}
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
                  style={{
                    alignSelf: "flex-start",
                    marginTop: 6,
                    opacity: state === "sending" ? 0.7 : 1,
                  }}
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
          )}
        </div>
      </Container>
    </section>
  );
}
