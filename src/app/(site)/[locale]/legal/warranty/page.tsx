import * as React from "react";
import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/atoms";
import LexicalRenderer from "@/components/blog/LexicalRenderer";
import { getWarranty } from "@/lib/content";

type Props = { params: Promise<{ locale: "da" | "en" }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const w = await getWarranty(locale);
  const fallbackTitle =
    locale === "da" ? "Garanti — Grønt Land DK" : "Warranty — Grønt Land DK";
  return {
    title: w.seo?.title || w.headline || fallbackTitle,
    description:
      w.seo?.description ||
      w.summary ||
      (locale === "da"
        ? "Vores garanti på håndværk og udførelse, ud over AB18-standarden."
        : "Our workmanship warranty, exceeding the Danish AB18 standard."),
    alternates: {
      canonical: `/${locale}/legal/warranty`,
      languages: {
        da: "/da/legal/warranty",
        en: "/en/legal/warranty",
      },
    },
  };
}

export default async function WarrantyPage({ params }: Props) {
  const { locale } = await params;
  const w = await getWarranty(locale);

  const fallbackHeadline =
    locale === "da"
      ? `${w.lengthYears}-årig garanti på håndværk`
      : `${w.lengthYears}-year workmanship warranty`;
  const fallbackSummary =
    locale === "da"
      ? "Hvert projekt leveres med skriftlig garanti, ud over AB18-standarden. Den dækker selve håndværket — fra fundament til finish — i hele garantiperioden."
      : "Every project ships with a written warranty exceeding the AB18 standard. It covers the workmanship — from foundation to finish — for the full guarantee period.";

  return (
    <div style={{ background: "var(--bg)" }}>
      <section
        style={{ padding: "60px 40px 32px", borderBottom: "1px solid var(--line)" }}
        className="gl-padding-x"
      >
        <Container max={900}>
          <Eyebrow num="↘">
            {locale === "da" ? "Garanti" : "Warranty"}
          </Eyebrow>
          <h1
            className="serif gl-hero-display"
            style={{
              fontSize: 64,
              lineHeight: 1.1,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              margin: "16px 0 0",
              paddingBottom: "0.05em",
            }}
          >
            {w.headline || fallbackHeadline}
          </h1>
          <p
            style={{
              marginTop: 24,
              fontSize: 19,
              color: "var(--ink-body)",
              lineHeight: 1.55,
              maxWidth: 720,
            }}
          >
            {w.summary || fallbackSummary}
          </p>
        </Container>
      </section>

      {(w.covered.length > 0 || w.notCovered.length > 0) && (
        <section style={{ padding: "60px 40px" }} className="gl-padding-x">
          <Container
            max={1000}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 60,
            }}
            className="gl-grid-2"
          >
            {w.covered.length > 0 && (
              <div>
                <div
                  className="mono"
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.14em",
                    color: "var(--forest)",
                    textTransform: "uppercase",
                  }}
                >
                  ✓ {locale === "da" ? "Dækket" : "Covered"}
                </div>
                <ul style={{ marginTop: 16, padding: 0, listStyle: "none" }}>
                  {w.covered.map((c) => (
                    <li
                      key={c.title}
                      style={{
                        borderTop: "1px solid var(--line)",
                        padding: "16px 0",
                      }}
                    >
                      <div
                        className="serif"
                        style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}
                      >
                        {c.title}
                      </div>
                      {c.description && (
                        <div style={{ fontSize: 14, color: "var(--ink-body)", lineHeight: 1.55 }}>
                          {c.description}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {w.notCovered.length > 0 && (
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
                  ✗ {locale === "da" ? "Ikke dækket" : "Not covered"}
                </div>
                <ul style={{ marginTop: 16, padding: 0, listStyle: "none" }}>
                  {w.notCovered.map((c) => (
                    <li
                      key={c.title}
                      style={{
                        borderTop: "1px solid var(--line)",
                        padding: "16px 0",
                      }}
                    >
                      <div
                        className="serif"
                        style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}
                      >
                        {c.title}
                      </div>
                      {c.description && (
                        <div style={{ fontSize: 14, color: "var(--ink-body)", lineHeight: 1.55 }}>
                          {c.description}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Container>
        </section>
      )}

      {w.body ? (
        <section
          style={{
            padding: "40px 40px 100px",
            borderTop: "1px solid var(--line)",
          }}
          className="gl-padding-x"
        >
          <Container max={760}>
            <LexicalRenderer
              content={w.body as Parameters<typeof LexicalRenderer>[0]["content"]}
            />
          </Container>
        </section>
      ) : null}
    </div>
  );
}
