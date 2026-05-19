import * as React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/atoms";
import { getCases } from "@/lib/content";
import CasesGrid from "@/components/CasesGrid";

export const metadata: Metadata = {
  title: "Cases — finished projects",
  description:
    "Selected projects from Grønt Land DK — apartments, houses, gardens and commercial interiors with before-and-after documentation.",
  alternates: { canonical: "/cases" },
};

type Props = { params: Promise<{ locale: "da" | "en" }> };

export default async function CasesPage({ params }: Props) {
  const { locale } = await params;
  const cases = await getCases(locale);

  return (
    <div style={{ background: "var(--bg)" }}>
      <section
        style={{
          padding: "80px 40px 32px",
          borderBottom: "1px solid var(--line)",
        }}
        className="gl-padding-x"
      >
        <Container>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 24,
              flexWrap: "wrap",
            }}
          >
            <div>
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.14em",
                  color: "var(--ink-mute)",
                  textTransform: "uppercase",
                }}
              >
                ↘ Cases
              </div>
              <h1
                className="serif gl-hero-display"
                style={{
                  fontSize: 80,
                  lineHeight: 1.05,
                  margin: "20px 0 0",
                  fontWeight: 400,
                  letterSpacing: "-0.02em",
                  paddingBottom: "0.1em",
                }}
              >
                240 finished projects,{" "}
                <em style={{ color: "var(--forest)" }}>so far</em>.
              </h1>
            </div>
            <div
              className="mono"
              style={{
                fontSize: 12,
                color: "var(--ink-mute)",
                letterSpacing: "0.1em",
              }}
            >
              SHOWING {cases.length} OF 240
            </div>
          </div>
        </Container>
      </section>

      <CasesGrid cases={cases} />
    </div>
  );
}
