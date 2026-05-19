import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Container,
  Eyebrow,
  Placeholder,
  Badge,
} from "@/components/atoms";
import { getCase, getCases, safeStaticParams } from "@/lib/content";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  return safeStaticParams(async () => {
    const cases = await getCases();
    return cases.map((c) => ({ slug: c.slug }));
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const c = await getCase(slug, locale as "da" | "en");
  if (!c) return { title: "Case" };
  return {
    title: `${c.t} — ${c.loc}`,
    description: c.intro,
    alternates: {
      canonical: `/${locale}/cases/${c.slug}`,
      languages: {
        da: `/da/cases/${c.slug}`,
        en: `/en/cases/${c.slug}`,
      },
    },
  };
}

export default async function CaseDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const cases = await getCases(locale as "da" | "en");
  const c = cases.find((x) => x.slug === slug);
  if (!c) notFound();

  const idx = cases.findIndex((x) => x.slug === c.slug);
  const prev = cases[(idx - 1 + cases.length) % cases.length];
  const next = cases[(idx + 1) % cases.length];

  return (
    <div style={{ background: "var(--bg)" }}>
      <section style={{ padding: "40px 40px 0" }} className="gl-padding-x">
        <Container>
          <div
            className="mono"
            style={{
              fontSize: 11,
              letterSpacing: "0.12em",
              color: "var(--ink-mute)",
              textTransform: "uppercase",
            }}
          >
            <Link
              href="/cases"
              style={{ color: "var(--ink-mute)", textDecoration: "none" }}
            >
              Cases
            </Link>{" "}
            / {c.cat} / <span style={{ color: "var(--forest)" }}>{c.t}</span>
          </div>

          <div
            className="gl-grid-2"
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 1fr",
              gap: 80,
              alignItems: "end",
              padding: "60px 0 60px",
            }}
          >
            <div>
              <Badge>{c.cat}</Badge>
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
                {c.t},{" "}
                <em style={{ color: "var(--forest)" }}>{c.loc.split("·")[0].trim()}</em>.
              </h1>
              <p
                style={{
                  marginTop: 28,
                  fontSize: 18,
                  color: "var(--ink-body)",
                  lineHeight: 1.55,
                  maxWidth: 580,
                }}
              >
                {c.intro}
              </p>
            </div>
            <div
              className="gl-grid-2"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
                fontSize: 13,
              }}
            >
              {c.facts.map(([k, v]) => (
                <div
                  key={k}
                  style={{ borderTop: "1px solid var(--ink)", paddingTop: 12 }}
                >
                  <div
                    className="mono"
                    style={{
                      fontSize: 10,
                      letterSpacing: "0.1em",
                      color: "var(--ink-mute)",
                      textTransform: "uppercase",
                    }}
                  >
                    {k}
                  </div>
                  <div style={{ marginTop: 6, fontSize: 16 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <Placeholder
              label={`hero · ${c.t.toLowerCase()}`}
              tone={c.tone}
              height={520}
            />
          </div>
        </Container>
      </section>

      <section
        style={{
          padding: "100px 40px",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
        }}
        className="gl-padding-x"
      >
        <Container
          max={1100}
          className="gl-grid-3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 56,
          }}
        >
          {[
            { n: "01", t: "Brief", d: c.brief },
            { n: "02", t: "Approach", d: c.approach },
            { n: "03", t: "Result", d: c.result },
          ].map((p) => (
            <div
              key={p.n}
              style={{ borderTop: "1px solid var(--ink)", paddingTop: 24 }}
            >
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.14em",
                  color: "var(--forest)",
                }}
              >
                {p.n}
              </div>
              <h3
                className="serif"
                style={{
                  margin: "12px 0 16px",
                  fontSize: 36,
                  fontWeight: 400,
                }}
              >
                {p.t}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: 15,
                  color: "var(--ink-body)",
                  lineHeight: 1.6,
                }}
              >
                {p.d}
              </p>
            </div>
          ))}
        </Container>
      </section>

      <section style={{ padding: "80px 40px" }} className="gl-padding-x">
        <Container
          className="gl-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
          }}
        >
          <Placeholder label="kitchen · finished" tone="leaf" height={520} />
          <div
            style={{
              display: "grid",
              gridTemplateRows: "1fr 1fr",
              gap: 24,
            }}
          >
            <Placeholder label="oak floor detail" tone="sand" height={248} />
            <Placeholder label="bathroom · marble" tone="leaf" height={248} />
          </div>
          <Placeholder
            label="stair landing · north light"
            tone="sand"
            height={420}
            style={{ gridColumn: "span 2" }}
          />
          <Placeholder label="garden after planting, may" tone="leaf" height={360} />
          <Placeholder label="cornice restored" tone="sand" height={360} />
        </Container>
      </section>

      <section
        style={{
          background: "var(--leaf-tint)",
          padding: "100px 40px",
          borderTop: "1px solid var(--moss-soft)",
        }}
        className="gl-padding-x"
      >
        <Container max={980} style={{ textAlign: "center" }}>
          <span
            className="serif"
            style={{ fontSize: 80, color: "var(--moss)", lineHeight: 0.6 }}
          >
            “
          </span>
          <p
            className="serif"
            style={{
              fontSize: 36,
              lineHeight: 1.25,
              fontWeight: 400,
              margin: "0 0 32px",
              letterSpacing: "-0.01em",
            }}
          >
            {c.quote}
          </p>
          <div
            className="mono"
            style={{
              fontSize: 12,
              letterSpacing: "0.14em",
              color: "var(--ink-mute)",
              textTransform: "uppercase",
            }}
          >
            {c.quoteBy}
          </div>
        </Container>
      </section>

      <section
        style={{ padding: "80px 40px", borderTop: "1px solid var(--line)" }}
        className="gl-padding-x"
      >
        <Container
          className="gl-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 32,
          }}
        >
          <Link
            href={`/${locale}/cases/${prev.slug}`}
            style={{
              display: "block",
              textDecoration: "none",
              color: "var(--ink)",
            }}
          >
            <div
              className="mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.12em",
                color: "var(--ink-mute)",
              }}
            >
              ← PREVIOUS
            </div>
            <h3
              className="serif"
              style={{ margin: "10px 0 0", fontSize: 32, fontWeight: 400 }}
            >
              {prev.t}
            </h3>
            <div style={{ fontSize: 13, color: "var(--ink-mute)", marginTop: 6 }}>
              {prev.loc.split("·")[0].trim()} · {prev.year}
            </div>
          </Link>
          <Link
            href={`/${locale}/cases/${next.slug}`}
            style={{
              display: "block",
              textDecoration: "none",
              color: "var(--ink)",
              textAlign: "right",
            }}
          >
            <div
              className="mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.12em",
                color: "var(--ink-mute)",
              }}
            >
              NEXT →
            </div>
            <h3
              className="serif"
              style={{ margin: "10px 0 0", fontSize: 32, fontWeight: 400 }}
            >
              {next.t}
            </h3>
            <div style={{ fontSize: 13, color: "var(--ink-mute)", marginTop: 6 }}>
              {next.loc.split("·")[0].trim()} · {next.year}
            </div>
          </Link>
        </Container>
      </section>
    </div>
  );
}
