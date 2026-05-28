import * as React from "react";
import type { Metadata } from "next";
import {
  Container,
  Eyebrow,
  Display,
  Placeholder,
} from "@/components/atoms";
import { Link } from "@/i18n/navigation";
import { getCertificates, getWarranty } from "@/lib/content";

type Props = { params: Promise<{ locale: "da" | "en" }> };

export const metadata: Metadata = {
  title: "About Us — eleven years of Danish craft",
  description:
    "Founded 2014 in Copenhagen, Grønt Land DK is a 28-person studio with its own joinery and an in-house garden team.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    n: "—",
    t: "Patience over speed",
    d: "We schedule for the difficult days, not the easy ones. A finished home is the only delivery that counts.",
  },
  {
    n: "—",
    t: "Materials with provenance",
    d: "Wood we can trace, stone from named quarries, paints with disclosed ingredients. We publish the full list before the contract.",
  },
  {
    n: "—",
    t: "One number to call",
    d: "A single foreman owns each project end-to-end. They are on site daily and on the phone after hours.",
  },
];

const TEAM = [
  { n: "Mikkel Holm", r: "Founder · Master Carpenter", y: "Since 2014", tone: "leaf" as const },
  { n: "Sofie Lind", r: "Founder · Landscape Architect", y: "Since 2014", tone: "sand" as const },
  { n: "Anders Kjær", r: "Project Lead · Renovation", y: "Since 2017", tone: "leaf" as const },
  { n: "Freja Bach", r: "Project Lead · Construction", y: "Since 2019", tone: "sand" as const },
  { n: "Johannes Vest", r: "Foreman · Joinery", y: "Since 2018", tone: "leaf" as const },
  { n: "Ida Skov", r: "Studio Manager", y: "Since 2021", tone: "sand" as const },
];

const CERT_FALLBACK = [
  "Byggeriets Garanti",
  "Dansk Byggeri",
  "AB18 Std.",
  "Tømrermester",
  "ISO 14001",
  "Svanemærket",
];

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const [certs, warranty] = await Promise.all([
    getCertificates(locale),
    getWarranty(locale),
  ]);
  return (
    <div style={{ background: "var(--bg)" }}>
      <section style={{ padding: "80px 40px 0" }} className="gl-padding-x">
        <Container>
          <Eyebrow num="↘">About Us</Eyebrow>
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
            Eleven years of{" "}
            <em style={{ color: "var(--forest)" }}>quiet</em> Danish craft.
          </h1>
          <p
            style={{
              marginTop: 36,
              fontSize: 19,
              color: "var(--ink-body)",
              lineHeight: 1.55,
              maxWidth: 640,
            }}
          >
            Founded in 2014 in Copenhagen by a carpenter and a landscape
            architect who got tired of seeing trades blame each other on site.
            Today, we&apos;re a 28-person studio with our own joinery and an
            in-house garden team.
          </p>
        </Container>
      </section>

      <section style={{ padding: "60px 40px" }} className="gl-padding-x">
        <Container>
          <Placeholder
            label="studio portrait · workshop floor"
            tone="leaf"
            height={520}
          />
        </Container>
      </section>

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
          <Eyebrow num="01">How we work</Eyebrow>
          <Display size={56} style={{ marginTop: 16, maxWidth: 720 }}>
            Three values
            <br />
            we don&apos;t <em>negotiate</em>.
          </Display>

          <div
            className="gl-grid-3"
            style={{
              marginTop: 56,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 56,
            }}
          >
            {VALUES.map((v) => (
              <div
                key={v.t}
                style={{ borderTop: "1px solid var(--ink)", paddingTop: 24 }}
              >
                <div
                  className="mono"
                  style={{
                    fontSize: 11,
                    color: "var(--moss)",
                    letterSpacing: "0.14em",
                  }}
                >
                  {v.n}
                </div>
                <h3
                  className="serif"
                  style={{
                    margin: "10px 0 14px",
                    fontSize: 32,
                    fontWeight: 400,
                  }}
                >
                  {v.t}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: 15,
                    color: "var(--ink-body)",
                    lineHeight: 1.6,
                  }}
                >
                  {v.d}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section style={{ padding: "100px 40px" }} className="gl-padding-x">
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
              <Eyebrow num="02">The team</Eyebrow>
              <Display size={56} style={{ marginTop: 16 }}>
                28 hands, on first <em>names</em>.
              </Display>
            </div>
            <span
              className="mono"
              style={{ fontSize: 12, color: "var(--ink-mute)" }}
            >
              SHOWING 6 OF 28
            </span>
          </div>

          <div
            className="gl-grid-3"
            style={{
              marginTop: 56,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 32,
            }}
          >
            {TEAM.map((p) => (
              <div key={p.n}>
                <Placeholder label="portrait" tone={p.tone} ratio="4 / 5" />
                <h4
                  className="serif"
                  style={{
                    margin: "20px 0 4px",
                    fontSize: 24,
                    fontWeight: 400,
                  }}
                >
                  {p.n}
                </h4>
                <div style={{ fontSize: 13, color: "var(--ink-body)" }}>{p.r}</div>
                <div
                  className="mono"
                  style={{
                    marginTop: 4,
                    fontSize: 11,
                    color: "var(--ink-mute)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {p.y}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section
        style={{
          padding: "80px 40px",
          borderTop: "1px solid var(--line)",
          background: "var(--leaf-tint)",
        }}
        className="gl-padding-x"
      >
        <Container
          max={1100}
          className="gl-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr",
            gap: 60,
            alignItems: "center",
          }}
        >
          <div>
            <Eyebrow num="03">
              {locale === "da" ? "Garanti" : "Warranty"}
            </Eyebrow>
            <Display size={48} style={{ marginTop: 16 }}>
              {locale === "da" ? (
                <>
                  <em>{warranty.lengthYears} år</em>
                  <br /> skriftlig garanti.
                </>
              ) : (
                <>
                  <em>{warranty.lengthYears} years</em>
                  <br /> in writing.
                </>
              )}
            </Display>
          </div>
          <div>
            <p
              style={{
                fontSize: 17,
                color: "var(--ink-body)",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              {warranty.summary ||
                (locale === "da"
                  ? "Hvert projekt leveres med skriftlig garanti, ud over AB18-standarden. Den dækker selve håndværket — fra fundament til finish — i hele garantiperioden."
                  : "Every project ships with a written warranty exceeding the AB18 standard. It covers the workmanship — from foundation to finish — for the full guarantee period.")}
            </p>
            <Link
              href="/legal/warranty"
              style={{
                marginTop: 24,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                color: "var(--forest)",
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              {locale === "da" ? "Læs vilkår" : "Read the full terms"} →
            </Link>
          </div>
        </Container>
      </section>

      <section
        style={{
          background: "var(--bg-deep)",
          color: "#D4DAD3",
          padding: "60px 40px",
        }}
        className="gl-padding-x"
      >
        <Container
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 32,
          }}
        >
          <div>
            <div
              className="mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.14em",
                color: "#7E9382",
              }}
            >
              ↘ CERTIFICATIONS
            </div>
            <h3
              className="serif"
              style={{
                margin: "8px 0 0",
                fontSize: 28,
                color: "#FBF9F4",
                fontWeight: 400,
              }}
            >
              Audited, insured, AB18 compliant.
            </h3>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {certs.length > 0
              ? certs.map((c) => {
                  const label = [c.title, c.year].filter(Boolean).join(" · ");
                  const chipStyle: React.CSSProperties = {
                    padding: "10px 16px",
                    border: "1px solid #2E3F33",
                    borderRadius: 4,
                    fontSize: 12,
                    color: "#D4DAD3",
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: "0.06em",
                  };
                  return c.file?.url ? (
                    <a
                      key={c.id}
                      href={c.file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={c.issuer ? `${c.title} — ${c.issuer}` : c.title}
                      style={{ ...chipStyle, textDecoration: "none" }}
                    >
                      {label}
                    </a>
                  ) : (
                    <div
                      key={c.id}
                      title={c.issuer ? `${c.title} — ${c.issuer}` : c.title}
                      style={chipStyle}
                    >
                      {label}
                    </div>
                  );
                })
              : CERT_FALLBACK.map((c) => (
                  <div
                    key={c}
                    style={{
                      padding: "10px 16px",
                      border: "1px solid #2E3F33",
                      borderRadius: 4,
                      fontSize: 12,
                      color: "#D4DAD3",
                      fontFamily: "'JetBrains Mono', monospace",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {c}
                  </div>
                ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
