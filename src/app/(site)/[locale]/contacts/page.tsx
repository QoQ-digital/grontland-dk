import * as React from "react";
import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/atoms";
import ContactForm from "@/components/ContactForm";
import { getSiteSettings } from "@/lib/content";

type Props = { params: Promise<{ locale: "da" | "en" }> };

export const metadata: Metadata = {
  title: "Contacts — workshop in Frederiksberg",
  description:
    "Reach our workshop in Frederiksberg, Copenhagen. Phone, email and an architects' direct line — answered within 24 hours.",
  alternates: { canonical: "/contacts" },
};

const DEFAULT_LINES = [
  {
    l: "General",
    v: "+45 70 12 34 56",
    sub: "Mon–Fri 08:00–18:00",
    k: "tel:+4570123456",
  },
  {
    l: "Email",
    v: "hello@grontland.dk",
    sub: "We answer within 24 hours",
    k: "mailto:hello@grontland.dk",
  },
  {
    l: "Architects line",
    v: "+45 70 12 34 78",
    sub: "Direct to project leads",
    k: "tel:+4570123478",
  },
  {
    l: "Press",
    v: "press@grontland.dk",
    sub: "Media kit on request",
    k: "mailto:press@grontland.dk",
  },
];

export default async function ContactsPage({ params }: Props) {
  const { locale } = await params;
  const site = await getSiteSettings(locale);
  const lines = [...DEFAULT_LINES];
  if (site.phone) {
    lines[0] = {
      l: locale === "da" ? "Generelt" : "General",
      v: site.phone,
      sub: "Mon–Fri 08:00–18:00",
      k: `tel:${site.phone.replace(/\s+/g, "")}`,
    };
  }
  if (site.email) {
    lines[1] = {
      l: "Email",
      v: site.email,
      sub: locale === "da" ? "Vi svarer inden for 24 timer" : "We answer within 24 hours",
      k: `mailto:${site.email}`,
    };
  }
  if (site.emergencyPhone) {
    lines.splice(2, 0, {
      l: locale === "da" ? "Akut linje" : "Emergency",
      v: site.emergencyPhone,
      sub: site.emergencyHours ?? (locale === "da" ? "Udenfor åbningstider" : "Out of hours"),
      k: `tel:${site.emergencyPhone.replace(/\s+/g, "")}`,
    });
  }
  return (
    <div style={{ background: "var(--bg)" }}>
      <section style={{ padding: "80px 40px 60px" }} className="gl-padding-x">
        <Container>
          <Eyebrow num="↘">Contacts</Eyebrow>
          <h1
            className="serif gl-hero-display"
            style={{
              fontSize: 100,
              lineHeight: 1.05,
              margin: "20px 0 0",
              fontWeight: 400,
              letterSpacing: "-0.025em",
              maxWidth: 1100,
              paddingBottom: "0.1em",
            }}
          >
            Reach the{" "}
            <em style={{ color: "var(--forest)" }}>workshop</em>.
          </h1>
        </Container>
      </section>

      <section style={{ padding: "0 40px 80px" }} className="gl-padding-x">
        <Container
          className="gl-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: 0,
            border: "1px solid var(--line)",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "relative",
              minHeight: 620,
              background: "#1B2620",
            }}
          >
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 800 620"
              preserveAspectRatio="xMidYMid slice"
              style={{ position: "absolute", inset: 0 }}
            >
              <rect width="800" height="620" fill="#1B2620" />
              <g stroke="#2E3F33" strokeWidth="1.2" fill="none">
                {Array.from({ length: 28 }).map((_, i) => (
                  <line key={"h" + i} x1="0" y1={i * 24 + 8} x2="800" y2={i * 24 + 8} />
                ))}
                {Array.from({ length: 36 }).map((_, i) => (
                  <line key={"v" + i} x1={i * 24 + 10} y1="0" x2={i * 24 + 10} y2="620" />
                ))}
              </g>
              <g stroke="#3D5A47" strokeWidth="2.2" fill="none">
                <path d="M0 280 Q 240 240 420 300 T 800 320" />
                <path d="M180 0 Q 200 320 240 620" />
                <path d="M520 0 Q 560 280 600 620" />
              </g>
              <rect x="80" y="320" width="180" height="120" fill="#2A3F32" opacity="0.7" />
              <rect x="600" y="120" width="120" height="100" fill="#2A3F32" opacity="0.7" />
              <g transform="translate(420 300)">
                <circle r="36" fill="#6B8C6F" opacity="0.2" />
                <circle r="20" fill="#6B8C6F" opacity="0.4" />
                <circle r="8" fill="#FBF9F4" />
              </g>
              <text
                x="448"
                y="296"
                fill="#FBF9F4"
                fontSize="13"
                fontFamily="'JetBrains Mono', monospace"
                letterSpacing="0.08em"
              >
                GRØNT LAND DK
              </text>
              <text
                x="448"
                y="312"
                fill="#9FAFA4"
                fontSize="11"
                fontFamily="'JetBrains Mono', monospace"
              >
                Falkoner Allé 58, Frederiksberg
              </text>
            </svg>
            <div
              style={{
                position: "absolute",
                top: 20,
                left: 20,
                background: "rgba(27,38,32,0.85)",
                color: "#FBF9F4",
                padding: "16px 20px",
                borderRadius: 4,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              ● OPEN NOW · 14:32 CET
            </div>
          </div>

          <div
            style={{
              background: "var(--bg-elev)",
              padding: "48px 48px",
            }}
          >
            <div
              className="mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.14em",
                color: "var(--forest)",
              }}
            >
              ↘ SEND A MESSAGE
            </div>
            <h2
              className="serif"
              style={{
                margin: "16px 0 28px",
                fontSize: 40,
                fontWeight: 400,
                lineHeight: 1.05,
              }}
            >
              How can we help?
            </h2>
            <ContactForm />
          </div>
        </Container>
      </section>

      <section style={{ padding: "60px 40px 120px" }} className="gl-padding-x">
        <Container
          className="gl-grid-4"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 32,
          }}
        >
          {lines.map((c) => (
            <a
              key={c.l}
              href={c.k}
              style={{
                display: "block",
                textDecoration: "none",
                color: "var(--ink)",
                borderTop: "1px solid var(--ink)",
                paddingTop: 18,
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.14em",
                  color: "var(--ink-mute)",
                  textTransform: "uppercase",
                }}
              >
                {c.l}
              </div>
              <div
                className="serif"
                style={{ fontSize: 28, marginTop: 10, lineHeight: 1.2 }}
              >
                {c.v}
              </div>
              <div style={{ fontSize: 12, color: "var(--ink-mute)", marginTop: 8 }}>
                {c.sub}
              </div>
            </a>
          ))}
        </Container>
      </section>
    </div>
  );
}
