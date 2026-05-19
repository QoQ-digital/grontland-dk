import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Container,
  Eyebrow,
  Display,
  Placeholder,
  Button,
} from "@/components/atoms";
import { getService, getServices, safeStaticParams } from "@/lib/content";
import ContactInline from "@/components/ContactInline";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  return safeStaticParams(async () => {
    const services = await getServices();
    return services.map((s) => ({ slug: s.slug }));
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const s = await getService(slug, locale as "da" | "en");
  if (!s) return { title: "Service" };
  return {
    title: `${s.t} — services`,
    description: s.desc,
    alternates: {
      canonical: `/${locale}/services/${s.slug}`,
      languages: {
        da: `/da/services/${s.slug}`,
        en: `/en/services/${s.slug}`,
      },
    },
  };
}

const PROCESS = [
  {
    n: "01",
    t: "Site visit & survey",
    d: "We walk through, measure and listen. You receive a written summary within three days.",
    img: "site survey",
  },
  {
    n: "02",
    t: "Concept & quote",
    d: "A clear scope, fixed price range and a recommended team — broken down trade by trade.",
    img: "concept boards",
  },
  {
    n: "03",
    t: "Drawings & permits",
    d: "Plans, elevations, materials. We file and track all permits with the local authority.",
    img: "drawings",
  },
  {
    n: "04",
    t: "Demolition & rough-in",
    d: "Careful protection of stairs and neighbours. Daily clean-up. Photo report twice a week.",
    img: "rough-in",
  },
  {
    n: "05",
    t: "Finish & install",
    d: "Cabinetry, tile, paint, lighting — installed by craftsmen we've worked with for years.",
    img: "finishing",
  },
  {
    n: "06",
    t: "Walkthrough & 5-yr care",
    d: "Punch list, handover binder, 5-year service plan. We answer the phone after the keys turn.",
    img: "handover",
  },
];

const WHY = [
  {
    t: "One responsible craftsperson",
    d: "Every project has a single foreman who is on site daily and reachable directly.",
  },
  {
    t: "Lived-in homes welcomed",
    d: "Dust walls, agreed quiet hours, weekly cleaning — we work without disrupting your life.",
  },
  {
    t: "Materials we'd live with",
    d: "Solid woods, real stone, low-VOC finishes. We publish the full materials list before we start.",
  },
  {
    t: "Warranty in writing",
    d: "5-year workmanship warranty on every renovation, beyond the Danish AB18 standard.",
  },
];

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const s = await getService(slug, locale as "da" | "en");
  if (!s) notFound();

  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Crumb + hero */}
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
              href="/services"
              style={{ color: "var(--ink-mute)", textDecoration: "none" }}
            >
              Services
            </Link>{" "}
            / <span style={{ color: "var(--forest)" }}>{s.t}</span>
          </div>

          <div
            className="gl-grid-2"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
              alignItems: "end",
              padding: "60px 0 80px",
            }}
          >
            <div>
              <Eyebrow num={s.n}>{s.t}</Eyebrow>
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
                {s.t},{" "}
                <em style={{ color: "var(--forest)" }}>refined</em>.
              </h1>
              <p
                style={{
                  marginTop: 28,
                  fontSize: 18,
                  color: "var(--ink-body)",
                  lineHeight: 1.55,
                  maxWidth: 480,
                }}
              >
                {s.intro}
              </p>
              <div
                style={{
                  marginTop: 28,
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <Button href={`/calculator?type=${s.slug}`} size="lg">
                  Estimate the cost
                </Button>
                <Button href="/#quote" variant="secondary" size="lg">
                  Get a free quote
                </Button>
              </div>
            </div>
            <Placeholder label={s.hero} tone={s.tone} ratio="4 / 3" />
          </div>
        </Container>
      </section>

      {/* Process */}
      <section
        style={{
          background: "var(--bg-elev)",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
          padding: "100px 40px",
        }}
        className="gl-padding-x"
      >
        <Container>
          <Eyebrow num="↘">The process</Eyebrow>
          <Display size={56} style={{ marginTop: 16, maxWidth: 720 }}>
            Six steps, no <em>surprises</em>.
          </Display>

          <div
            className="gl-grid-3"
            style={{
              marginTop: 64,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 0,
              borderLeft: "1px solid var(--line)",
              borderTop: "1px solid var(--line)",
            }}
          >
            {PROCESS.map((p) => (
              <div
                key={p.n}
                style={{
                  borderRight: "1px solid var(--line)",
                  borderBottom: "1px solid var(--line)",
                  background: "var(--bg-card)",
                }}
              >
                <Placeholder
                  label={p.img}
                  tone={p.n === "04" ? "sand" : "leaf"}
                  height={200}
                />
                <div style={{ padding: "24px 24px 28px" }}>
                  <div
                    className="mono"
                    style={{
                      fontSize: 11,
                      color: "var(--forest)",
                      letterSpacing: "0.14em",
                    }}
                  >
                    {p.n}
                  </div>
                  <h3
                    className="serif"
                    style={{
                      margin: "10px 0 8px",
                      fontSize: 26,
                      fontWeight: 400,
                    }}
                  >
                    {p.t}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 14,
                      color: "var(--ink-body)",
                      lineHeight: 1.55,
                    }}
                  >
                    {p.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why us */}
      <section style={{ padding: "100px 40px" }} className="gl-padding-x">
        <Container
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr",
            gap: 80,
          }}
        >
          <div>
            <Eyebrow num="↘">Why Grønt Land</Eyebrow>
            <Display size={48} style={{ marginTop: 16 }}>
              Specifically for <em>{s.t.toLowerCase()}</em>.
            </Display>
          </div>
          <div
            className="gl-grid-2"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 32,
            }}
          >
            {WHY.map((p) => (
              <div
                key={p.t}
                style={{ borderTop: "1px solid var(--ink)", paddingTop: 18 }}
              >
                <h4
                  style={{
                    margin: "0 0 10px",
                    fontSize: 17,
                    fontWeight: 500,
                  }}
                >
                  {p.t}
                </h4>
                <p
                  style={{
                    margin: 0,
                    fontSize: 14,
                    color: "var(--ink-body)",
                    lineHeight: 1.55,
                  }}
                >
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Inline contact form */}
      <ContactInline serviceLabel={s.t} />
    </div>
  );
}
