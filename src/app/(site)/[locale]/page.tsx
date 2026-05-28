import * as React from "react";
import Link from "next/link";
import {
  Container,
  Eyebrow,
  Display,
  Placeholder,
  Button,
} from "@/components/atoms";
import BeforeAfter from "@/components/BeforeAfter";
import QuoteForm from "@/components/QuoteForm";
import { getHomePageHero } from "@/lib/content";

type Props = { params: Promise<{ locale: "da" | "en" }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const hero = await getHomePageHero(locale);
  return (
    <>
      {/* Hero */}
      <section style={{ position: "relative", padding: "0 40px" }} className="gl-padding-x">
        <Container
          style={{
            padding: "80px 0 40px",
            display: "grid",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: 60,
            alignItems: "end",
          }}
        >
          <div className="gl-grid-2-child">
            <Eyebrow num="EST. 2014">
              Renovation · Construction · Landscape
            </Eyebrow>
            <h1
              className="serif gl-hero-display"
              style={{
                margin: "28px 0 0",
                fontSize: 104,
                lineHeight: 1.05,
                letterSpacing: "-0.025em",
                fontWeight: 400,
                color: "var(--ink)",
                paddingBottom: "0.1em",
              }}
            >
              Patient
              <br />
              building, <em style={{ color: "var(--forest)" }}>rooted</em>
              <br />
              in the North.
            </h1>
            <p
              style={{
                marginTop: 36,
                fontSize: 19,
                lineHeight: 1.5,
                color: "var(--ink-body)",
                maxWidth: 480,
              }}
            >
              We renovate apartments, build houses and shape gardens around
              Copenhagen — with the calm and care that good craft requires.
            </p>
            <div
              style={{
                marginTop: 36,
                display: "flex",
                gap: 12,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <Button href="/#quote" size="lg">
                Get a free quote
              </Button>
              <Button href="/calculator" variant="secondary" size="lg">
                Estimate the cost
              </Button>
              <Button href="/cases" variant="secondary" size="lg">
                See our work
              </Button>
            </div>
            <div
              style={{
                marginTop: 56,
                display: "flex",
                gap: 48,
                alignItems: "flex-start",
                flexWrap: "wrap",
              }}
            >
              {[
                { n: "11", l: "Years in Denmark" },
                { n: "240+", l: "Finished projects" },
                { n: "98%", l: "On time, on budget" },
              ].map((s) => (
                <div key={s.l}>
                  <div
                    className="serif"
                    style={{ fontSize: 44, lineHeight: 1, color: "var(--forest)" }}
                  >
                    {s.n}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--ink-mute)",
                      marginTop: 6,
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                    }}
                  >
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: "relative" }}>
            {hero.video?.url ? (
              <video
                src={hero.video.url}
                poster={hero.image?.url}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                style={{
                  width: "100%",
                  aspectRatio: "4 / 5",
                  objectFit: "cover",
                  borderRadius: 2,
                  display: "block",
                  background: "var(--leaf-tint)",
                }}
                aria-label={hero.image?.alt ?? "Studio hero"}
              />
            ) : hero.image?.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={hero.image.url}
                alt={hero.image.alt ?? "Studio hero"}
                style={{
                  width: "100%",
                  aspectRatio: "4 / 5",
                  objectFit: "cover",
                  borderRadius: 2,
                  display: "block",
                }}
              />
            ) : (
              <Placeholder
                label="hero · finished living room, north light"
                tone="leaf"
                ratio="4 / 5"
              />
            )}
            <div
              style={{
                position: "absolute",
                left: -32,
                bottom: 32,
                background: "var(--bg-card)",
                padding: 20,
                borderRadius: 4,
                boxShadow: "var(--shadow-2)",
                maxWidth: 280,
                border: "1px solid var(--line)",
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  letterSpacing: "0.12em",
                  color: "var(--forest)",
                  marginBottom: 8,
                }}
              >
                ● ON SITE NOW
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.45, color: "var(--ink)" }}>
                Townhouse refurbishment in Østerbro — week 6 of 14.
              </div>
              <div
                style={{
                  marginTop: 12,
                  height: 4,
                  background: "var(--leaf-tint)",
                  borderRadius: 999,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "42%",
                    height: "100%",
                    background: "var(--moss)",
                  }}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Services band */}
      <section
        id="services"
        style={{ borderTop: "1px solid var(--line)", marginTop: 100 }}
      >
        <Container style={{ padding: "80px 40px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: 56,
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div>
              <Eyebrow num="01">What we do</Eyebrow>
              <Display size={56} style={{ marginTop: 16, maxWidth: 720 }}>
                Four crafts, <em>one studio</em>.
              </Display>
            </div>
            <Link
              href="/services"
              style={{
                color: "var(--forest)",
                textDecoration: "none",
                fontSize: 14,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              All services <span>↗</span>
            </Link>
          </div>

          <div
            className="gl-grid-4"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 0,
              borderTop: "1px solid var(--line)",
              borderLeft: "1px solid var(--line)",
            }}
          >
            {[
              {
                n: "01",
                t: "Renovation",
                d: "Apartments and homes — kitchens, bathrooms, full interiors.",
                tone: "leaf" as const,
                slug: "renovation",
              },
              {
                n: "02",
                t: "Construction",
                d: "New builds and major extensions for houses and summer cottages.",
                tone: "sand" as const,
                slug: "construction",
              },
              {
                n: "03",
                t: "Landscaping",
                d: "Gardens, planting plans, paving, decks and outdoor rooms.",
                tone: "leaf" as const,
                slug: "landscaping",
              },
              {
                n: "04",
                t: "Terraces / Outdoor",
                d: "Decks, pergolas, outdoor kitchens and seating areas.",
                tone: "sand" as const,
                slug: "terraces",
              },
            ].map((s) => (
              <Link
                key={s.n}
                href={`/services/${s.slug}`}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  borderRight: "1px solid var(--line)",
                  borderBottom: "1px solid var(--line)",
                  textDecoration: "none",
                  color: "var(--ink)",
                  background: "var(--bg-elev)",
                  transition: "background .25s",
                }}
              >
                <Placeholder label={s.t.toLowerCase()} tone={s.tone} height={220} />
                <div
                  style={{
                    padding: "24px 22px 28px",
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    className="mono"
                    style={{
                      fontSize: 11,
                      color: "var(--ink-mute)",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {s.n}
                  </div>
                  <h3
                    className="serif"
                    style={{
                      margin: "12px 0 10px",
                      fontSize: 28,
                      fontWeight: 400,
                    }}
                  >
                    {s.t}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: "var(--ink-body)",
                      lineHeight: 1.55,
                      margin: 0,
                      flex: 1,
                    }}
                  >
                    {s.d}
                  </p>
                  <span
                    style={{
                      marginTop: 18,
                      color: "var(--forest)",
                      fontSize: 13,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    Read more <span>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Before / After */}
      <section
        style={{
          background: "var(--bg-deep)",
          color: "#F4F1EA",
          padding: "100px 40px",
        }}
      >
        <Container>
          <div
            className="gl-grid-2"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.4fr",
              gap: 80,
              alignItems: "center",
            }}
          >
            <div>
              <Eyebrow num="02" style={{ color: "#9FAFA4" }}>
                Before &amp; after
              </Eyebrow>
              <h2
                className="serif gl-display"
                style={{
                  margin: "16px 0 24px",
                  fontSize: 64,
                  fontWeight: 400,
                  lineHeight: 1.05,
                  color: "#FBF9F4",
                }}
              >
                The honest review
                <br />
                is in the <em>walls</em>.
              </h2>
              <p
                style={{
                  fontSize: 17,
                  lineHeight: 1.55,
                  color: "#C4CDC7",
                  maxWidth: 420,
                }}
              >
                Drag the slider. Each project is documented end-to-end — the
                dust, the careful planning, the day the keys go back to the
                owner.
              </p>
              <div style={{ marginTop: 32, display: "flex", gap: 12 }}>
                <Button
                  href="/cases"
                  style={{
                    background: "#FBF9F4",
                    color: "var(--forest)",
                    border: "1px solid #FBF9F4",
                  }}
                >
                  Browse cases
                </Button>
              </div>
            </div>
            <BeforeAfter height={460} />
          </div>
        </Container>
      </section>

      {/* Get a quote */}
      <section id="quote" style={{ padding: "120px 40px" }} className="gl-padding-x">
        <Container
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "start",
          }}
        >
          <div>
            <Eyebrow num="03">Quick quote</Eyebrow>
            <Display size={64} style={{ marginTop: 16 }}>
              A free estimate
              <br />
              in <em>24 hours</em>.
            </Display>
            <p
              style={{
                marginTop: 20,
                fontSize: 17,
                color: "var(--ink-body)",
                maxWidth: 460,
                lineHeight: 1.55,
              }}
            >
              Tell us what you&apos;d like to build, renovate or grow. We answer
              with a transparent budget range and a recommended next step — no
              obligation.
            </p>
            <div
              style={{
                marginTop: 36,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {[
                "We respond within 24 hours",
                "Site visit included for projects above 80 m²",
                "Fixed-price option after the survey",
              ].map((l) => (
                <div
                  key={l}
                  style={{
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                    fontSize: 14,
                    color: "var(--ink)",
                  }}
                >
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 999,
                      background: "var(--leaf-tint)",
                      border: "1px solid var(--moss-soft)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--forest)",
                      fontSize: 11,
                    }}
                  >
                    ✓
                  </span>
                  {l}
                </div>
              ))}
            </div>
          </div>

          <QuoteForm />
        </Container>
      </section>
    </>
  );
}
