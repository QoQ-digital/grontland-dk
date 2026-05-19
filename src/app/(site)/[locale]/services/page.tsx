import * as React from "react";
import type { Metadata } from "next";
import {
  Container,
  Eyebrow,
  Placeholder,
  Button,
} from "@/components/atoms";
import { getServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services — Renovation, Construction, Landscaping",
  description:
    "Four crafts under one roof: renovation, construction, landscaping and outdoor terraces. End-to-end delivery in and around Copenhagen.",
  alternates: { canonical: "/services" },
};

type Props = { params: Promise<{ locale: "da" | "en" }> };

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  const services = await getServices(locale);

  return (
    <div style={{ background: "var(--bg)" }}>
      <section
        style={{
          padding: "80px 40px 40px",
          borderBottom: "1px solid var(--line)",
        }}
        className="gl-padding-x"
      >
        <Container>
          <Eyebrow num="↘">Services</Eyebrow>
          <h1
            className="serif gl-hero-display"
            style={{
              fontSize: 88,
              lineHeight: 1.05,
              margin: "20px 0 0",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              maxWidth: 1100,
              paddingBottom: "0.1em",
            }}
          >
            Four crafts under{" "}
            <em style={{ color: "var(--forest)" }}>one roof</em>, finished to
            one standard.
          </h1>
          <p
            style={{
              marginTop: 32,
              maxWidth: 600,
              fontSize: 18,
              color: "var(--ink-body)",
              lineHeight: 1.55,
            }}
          >
            We work end-to-end — from the first survey to the last walkthrough —
            so a project never falls between trades.
          </p>
        </Container>
      </section>

      <section style={{ padding: "0 40px" }} className="gl-padding-x">
        <Container>
          {services.map((s, i) => (
            <div
              key={s.slug}
              className="gl-grid-2"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1.2fr",
                gap: 80,
                alignItems: "center",
                padding: "100px 0",
                borderBottom:
                  i < services.length - 1 ? "1px solid var(--line)" : "0",
              }}
            >
              <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
                <div
                  className="mono"
                  style={{
                    fontSize: 12,
                    color: "var(--forest)",
                    letterSpacing: "0.14em",
                  }}
                >
                  {s.n} — {s.t.toUpperCase()}
                </div>
                <h2
                  className="serif"
                  style={{
                    fontSize: 64,
                    lineHeight: 1.05,
                    margin: "20px 0 24px",
                    fontWeight: 400,
                    letterSpacing: "-0.015em",
                  }}
                >
                  {s.t}
                </h2>
                <p
                  style={{
                    fontSize: 17,
                    color: "var(--ink-body)",
                    lineHeight: 1.55,
                    maxWidth: 480,
                  }}
                >
                  {s.desc}
                </p>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "28px 0 36px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        display: "flex",
                        gap: 12,
                        alignItems: "center",
                        fontSize: 15,
                        paddingTop: 10,
                        borderTop: "1px solid var(--line)",
                      }}
                    >
                      <span
                        style={{
                          color: "var(--moss)",
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 12,
                        }}
                      >
                        —
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <Button href={`/services/${s.slug}`} variant="secondary">
                  Read about {s.t.toLowerCase()}
                </Button>
              </div>
              <Placeholder
                label={s.t.toLowerCase() + " · sample work"}
                tone={s.tone}
                ratio="5 / 4"
              />
            </div>
          ))}
        </Container>
      </section>
    </div>
  );
}
