import * as React from "react";
import type { Metadata } from "next";
import {
  Container,
  Eyebrow,
  Display,
  Placeholder,
} from "@/components/atoms";
import ContractorsForm from "@/components/ContractorsForm";

export const metadata: Metadata = {
  title: "For Contractors & Architects",
  description:
    "Three ways we collaborate with studios and developers — design-and-build, site lead only, or fully white-label.",
  alternates: { canonical: "/for-contractors" },
};

const MODELS = [
  {
    n: "A",
    t: "Design-and-build",
    d: "You hand us drawings, we deliver the finished home. Clear scope, single quote, fixed handover date.",
  },
  {
    n: "B",
    t: "Site lead only",
    d: "We manage your site, trades and schedule. Your studio remains the lead designer; we publish weekly reports.",
  },
  {
    n: "C",
    t: "White-label",
    d: "We work under your name. Your client never knows we exist; you sign off and bill them directly.",
  },
];

const PARTNERS = [
  { studio: "Studio Vej", t: "Townhouse · Østerbro", note: "Design-and-build" },
  { studio: "Holm & Berg arkitekter", t: "Office HQ · Vesterbro", note: "Site lead only" },
  { studio: "Nord Bygg ApS", t: "Detached new build · Holte", note: "White-label" },
];

export default function ContractorsPage() {
  return (
    <div style={{ background: "var(--bg)" }}>
      <section
        style={{
          padding: "80px 40px 60px",
          borderBottom: "1px solid var(--line)",
        }}
        className="gl-padding-x"
      >
        <Container
          className="gl-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 1fr",
            gap: 80,
            alignItems: "end",
          }}
        >
          <div>
            <Eyebrow num="↘">For contractors &amp; architects</Eyebrow>
            <h1
              className="serif gl-hero-display"
              style={{
                fontSize: 88,
                lineHeight: 1.05,
                margin: "20px 0 0",
                fontWeight: 400,
                letterSpacing: "-0.025em",
                paddingBottom: "0.1em",
              }}
            >
              We&apos;re the{" "}
              <em style={{ color: "var(--forest)" }}>execution</em> partner you
              put on the cover.
            </h1>
            <p
              style={{
                marginTop: 32,
                fontSize: 18,
                color: "var(--ink-body)",
                lineHeight: 1.55,
                maxWidth: 560,
              }}
            >
              For studios and developers who need a builder that respects the
              drawings — and protects the relationship with the client.
            </p>
          </div>
          <Placeholder
            label="contractor portrait · site meeting"
            tone="forest"
            ratio="4 / 5"
          />
        </Container>
      </section>

      <section style={{ padding: "100px 40px" }} className="gl-padding-x">
        <Container>
          <Eyebrow num="01">Cooperation model</Eyebrow>
          <Display size={56} style={{ marginTop: 16, maxWidth: 720 }}>
            Three ways
            <br />
            we <em>collaborate</em>.
          </Display>

          <div
            className="gl-grid-3"
            style={{
              marginTop: 56,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 0,
              borderTop: "1px solid var(--ink)",
            }}
          >
            {MODELS.map((m, i) => (
              <div
                key={m.n}
                style={{
                  padding: "32px 28px 36px",
                  borderRight: i < MODELS.length - 1 ? "1px solid var(--line)" : 0,
                }}
              >
                <div
                  className="serif"
                  style={{
                    fontSize: 56,
                    color: "var(--forest)",
                    lineHeight: 1,
                  }}
                >
                  {m.n}
                </div>
                <h3
                  className="serif"
                  style={{
                    margin: "20px 0 12px",
                    fontSize: 28,
                    fontWeight: 400,
                  }}
                >
                  {m.t}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: 15,
                    color: "var(--ink-body)",
                    lineHeight: 1.55,
                  }}
                >
                  {m.d}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section
        style={{
          background: "var(--bg-elev)",
          borderTop: "1px solid var(--line)",
          padding: "100px 40px",
        }}
        className="gl-padding-x"
      >
        <Container>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div>
              <Eyebrow num="02">Recent partner work</Eyebrow>
              <Display size={48} style={{ marginTop: 16 }}>
                Built behind <em>their</em> covers.
              </Display>
            </div>
            <span
              className="mono"
              style={{ fontSize: 12, color: "var(--ink-mute)" }}
            >
              2024 – 2025
            </span>
          </div>

          <div
            className="gl-grid-3"
            style={{
              marginTop: 56,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
          >
            {PARTNERS.map((c, i) => (
              <div key={c.t}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 4,
                  }}
                >
                  <Placeholder
                    label="before"
                    tone={i % 2 ? "sand" : "leaf"}
                    height={260}
                  />
                  <Placeholder
                    label="after"
                    tone={i % 2 ? "leaf" : "sand"}
                    height={260}
                  />
                </div>
                <div
                  className="mono"
                  style={{
                    marginTop: 16,
                    fontSize: 11,
                    letterSpacing: "0.12em",
                    color: "var(--moss)",
                  }}
                >
                  {c.note.toUpperCase()}
                </div>
                <h4
                  className="serif"
                  style={{
                    margin: "8px 0 4px",
                    fontSize: 24,
                    fontWeight: 400,
                  }}
                >
                  {c.t}
                </h4>
                <div style={{ fontSize: 13, color: "var(--ink-body)" }}>
                  For {c.studio}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContractorsForm />
    </div>
  );
}
