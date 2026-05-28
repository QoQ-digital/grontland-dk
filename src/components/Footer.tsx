import * as React from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Logo, Eyebrow } from "./atoms";
import { getSiteSettings } from "@/lib/content";

export default async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const locale = (await getLocale()) as "da" | "en";
  const site = await getSiteSettings(locale);

  return (
    <footer
      style={{
        background: "var(--bg-deep)",
        color: "#D4DAD3",
        position: "relative",
      }}
    >
      <div style={{ borderBottom: "1px solid #2A3A30" }}>
        <div
          className="gl-padding-x gl-grid-2"
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "0 40px",
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: 0,
          }}
        >
          <div
            style={{
              padding: "60px 40px 60px 0",
              borderRight: "1px solid #2A3A30",
            }}
          >
            <Eyebrow num="→" style={{ color: "#7E9382" }}>
              {t("visitWorkshop")}
            </Eyebrow>
            <h3
              className="serif"
              style={{
                margin: "16px 0 24px",
                fontSize: 40,
                lineHeight: 1.1,
                color: "#FBF9F4",
                fontWeight: 400,
              }}
            >
              Frederiksberg, Copenhagen
              <br />
              Denmark
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
                fontSize: 14,
              }}
            >
              <div>
                <div style={{ color: "#7E9382", fontSize: 12, marginBottom: 6 }}>
                  {t("address")}
                </div>
                <div>
                  Falkoner Allé 58
                  <br />
                  2000 Frederiksberg
                </div>
              </div>
              <div>
                <div style={{ color: "#7E9382", fontSize: 12, marginBottom: 6 }}>
                  {t("hours")}
                </div>
                <div>
                  Mon–Fri 08:00–18:00
                  <br />
                  Sat 10:00–14:00
                </div>
              </div>
              <div>
                <div style={{ color: "#7E9382", fontSize: 12, marginBottom: 6 }}>
                  {t("phone")}
                </div>
                {site.phone ? (
                  <a
                    href={`tel:${site.phone.replace(/\s+/g, "")}`}
                    style={{ color: "#FBF9F4", textDecoration: "none" }}
                  >
                    {site.phone}
                  </a>
                ) : (
                  <span style={{ color: "#FBF9F4" }}>+45 70 12 34 56</span>
                )}
                {site.emergencyPhone && (
                  <div style={{ marginTop: 14 }}>
                    <div
                      className="mono"
                      style={{
                        color: "#E8B7A0",
                        fontSize: 10,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        marginBottom: 4,
                      }}
                    >
                      ● {locale === "da" ? "Akut" : "Emergency"}
                    </div>
                    <a
                      href={`tel:${site.emergencyPhone.replace(/\s+/g, "")}`}
                      style={{ color: "#FBF9F4", textDecoration: "none" }}
                    >
                      {site.emergencyPhone}
                    </a>
                    {site.emergencyHours && (
                      <div style={{ color: "#9FAFA4", fontSize: 11, marginTop: 2 }}>
                        {site.emergencyHours}
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div>
                <div style={{ color: "#7E9382", fontSize: 12, marginBottom: 6 }}>
                  {t("email")}
                </div>
                <a
                  href="mailto:hello@grontland.dk"
                  style={{ color: "#FBF9F4", textDecoration: "none" }}
                >
                  hello@grontland.dk
                </a>
              </div>
            </div>
          </div>
          <div style={{ position: "relative", minHeight: 360, overflow: "hidden" }}>
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 600 400"
              preserveAspectRatio="xMidYMid slice"
              style={{ position: "absolute", inset: 0 }}
            >
              <rect width="600" height="400" fill="#1B2620" />
              <g stroke="#2E3F33" strokeWidth="1.2" fill="none">
                {Array.from({ length: 18 }).map((_, i) => (
                  <line key={"h" + i} x1="0" y1={i * 24 + 8} x2="600" y2={i * 24 + 8} />
                ))}
                {Array.from({ length: 26 }).map((_, i) => (
                  <line key={"v" + i} x1={i * 24 + 10} y1="0" x2={i * 24 + 10} y2="400" />
                ))}
              </g>
              <g stroke="#3D5A47" strokeWidth="2" fill="none">
                <path d="M0 180 Q 200 160 300 200 T 600 220" />
                <path d="M120 0 Q 140 200 180 400" />
                <path d="M380 0 Q 420 180 460 400" />
              </g>
              <rect x="60" y="220" width="120" height="100" fill="#2A3F32" opacity="0.7" />
              <rect x="430" y="60" width="100" height="80" fill="#2A3F32" opacity="0.7" />
              <g transform="translate(300 200)">
                <circle r="22" fill="#6B8C6F" opacity="0.25" />
                <circle r="12" fill="#6B8C6F" opacity="0.4" />
                <circle r="5" fill="#FBF9F4" />
              </g>
              <text
                x="316"
                y="196"
                fill="#FBF9F4"
                fontSize="11"
                fontFamily="'JetBrains Mono', monospace"
                letterSpacing="0.08em"
              >
                GRØNT LAND DK
              </text>
              <text
                x="316"
                y="210"
                fill="#7E9382"
                fontSize="10"
                fontFamily="'JetBrains Mono', monospace"
              >
                55.6814° N · 12.5364° E
              </text>
            </svg>
          </div>
        </div>
      </div>

      <div
        className="gl-padding-x gl-grid-4"
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          padding: "60px 40px 40px",
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
          gap: 60,
        }}
      >
        <div>
          <div style={{ color: "#FBF9F4" }}>
            <Logo size={20} color="#FBF9F4" />
          </div>
          <p
            style={{
              color: "#9FAFA4",
              fontSize: 14,
              lineHeight: 1.6,
              marginTop: 16,
              maxWidth: 320,
            }}
          >
            {t("tagline")}
          </p>
          <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
            {["Instagram", "LinkedIn", "Houzz"].map((s) => (
              <a
                key={s}
                href="#"
                style={{
                  fontSize: 12,
                  padding: "6px 12px",
                  border: "1px solid #2E3F33",
                  borderRadius: 999,
                  color: "#9FAFA4",
                  textDecoration: "none",
                }}
              >
                {s}
              </a>
            ))}
          </div>
        </div>
        <div>
          <div
            style={{
              color: "#7E9382",
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 18,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {t("services")}
          </div>
          {[
            { id: "renovation", h: "/services/renovation" },
            { id: "construction", h: "/services/construction" },
            { id: "landscaping", h: "/services/landscaping" },
            { id: "terraces", h: "/services/terraces" },
          ].map((s) => (
            <Link
              key={s.id}
              href={s.h}
              style={{
                display: "block",
                color: "#D4DAD3",
                textDecoration: "none",
                padding: "6px 0",
                fontSize: 14,
              }}
            >
              {s.id.charAt(0).toUpperCase() + s.id.slice(1)}
            </Link>
          ))}
        </div>
        <div>
          <div
            style={{
              color: "#7E9382",
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 18,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {t("company")}
          </div>
          {[
            { key: "about", h: "/about" },
            { key: "cases", h: "/cases" },
            { key: "blog", h: "/blog" },
            { key: "contractors", h: "/for-contractors" },
          ].map((s) => (
            <Link
              key={s.key}
              href={s.h}
              style={{
                display: "block",
                color: "#D4DAD3",
                textDecoration: "none",
                padding: "6px 0",
                fontSize: 14,
              }}
            >
              {tNav(s.key)}
            </Link>
          ))}
        </div>
        <div>
          <div
            style={{
              color: "#7E9382",
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 18,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {t("newsletter")}
          </div>
          <p
            style={{
              color: "#9FAFA4",
              fontSize: 13,
              lineHeight: 1.55,
              margin: "0 0 14px",
            }}
          >
            {t("newsletterDescription")}
          </p>
          <form
            style={{
              display: "flex",
              border: "1px solid #2E3F33",
              borderRadius: 999,
              overflow: "hidden",
              background: "#23302A",
            }}
            action="/api/newsletter"
            method="post"
          >
            <input
              name="email"
              type="email"
              required
              placeholder={t("newsletterPlaceholder")}
              style={{
                flex: 1,
                background: "transparent",
                border: 0,
                outline: 0,
                color: "#FBF9F4",
                padding: "10px 16px",
                fontSize: 13,
                fontFamily: "inherit",
              }}
            />
            <button
              type="submit"
              style={{
                background: "#6B8C6F",
                color: "#FBF9F4",
                border: 0,
                padding: "0 18px",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
              }}
              aria-label={t("subscribe")}
            >
              →
            </button>
          </form>
        </div>
      </div>

      {site.memberships.length > 0 && (
        <div style={{ borderTop: "1px solid #2A3A30" }}>
          <div
            className="gl-padding-x"
            style={{
              maxWidth: 1320,
              margin: "0 auto",
              padding: "24px 40px",
              display: "flex",
              alignItems: "center",
              gap: 32,
              flexWrap: "wrap",
              justifyContent: "center",
              opacity: 0.7,
            }}
          >
            {site.memberships.map((m) =>
              m.logo?.url ? (
                m.url ? (
                  <a
                    key={m.name}
                    href={m.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: "inline-block" }}
                    aria-label={m.name}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={m.logo.url}
                      alt={m.name}
                      style={{
                        height: 32,
                        width: "auto",
                        filter: "grayscale(100%) brightness(1.8)",
                      }}
                    />
                  </a>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={m.name}
                    src={m.logo.url}
                    alt={m.name}
                    style={{
                      height: 32,
                      width: "auto",
                      filter: "grayscale(100%) brightness(1.8)",
                    }}
                  />
                )
              ) : null,
            )}
          </div>
        </div>
      )}

      <div style={{ borderTop: "1px solid #2A3A30" }}>
        <div
          className="gl-padding-x"
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "20px 40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 12,
            color: "#7E9382",
            fontFamily: "'JetBrains Mono', monospace",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>{t("copyright", { year: new Date().getFullYear() })}</span>
            {site.cvr && (
              <>
                <span aria-hidden style={{ opacity: 0.5 }}>·</span>
                <span>CVR {site.cvr}</span>
              </>
            )}
            {site.authorizations.map((a) => (
              <React.Fragment key={`${a.label}-${a.number}`}>
                <span aria-hidden style={{ opacity: 0.5 }}>·</span>
                <span title={a.label}>{a.label} {a.number}</span>
              </React.Fragment>
            ))}
          </div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            <Link href="/legal/privacy" style={{ color: "#7E9382", textDecoration: "none" }}>
              {t("legal.privacy")}
            </Link>
            <Link href="/legal/cookies" style={{ color: "#7E9382", textDecoration: "none" }}>
              {t("legal.cookies")}
            </Link>
            <Link href="/legal/gdpr" style={{ color: "#7E9382", textDecoration: "none" }}>
              {t("legal.gdpr")}
            </Link>
            <Link href="/legal/terms" style={{ color: "#7E9382", textDecoration: "none" }}>
              {t("legal.terms")}
            </Link>
            <Link href="/legal/warranty" style={{ color: "#7E9382", textDecoration: "none" }}>
              {t("legal.warranty")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
