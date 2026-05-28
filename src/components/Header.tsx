"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo, Button } from "./atoms";
import LocaleSwitcher from "./LocaleSwitcher";

const links = [
  { id: "services", href: "/services" },
  { id: "cases", href: "/cases" },
  { id: "blog", href: "/blog" },
  { id: "about", href: "/about" },
  { id: "contractors", href: "/for-contractors" },
  { id: "contacts", href: "/contacts" },
] as const;

type Props = { phone?: string };

export default function Header({ phone }: Props) {
  const t = useTranslations("nav");
  const tCta = useTranslations("cta");
  const pathname = usePathname() ?? "/";
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const telHref = phone ? `tel:${phone.replace(/\s+/g, "")}` : undefined;

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: "rgba(244,241,234,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div
          className="gl-padding-x"
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "16px 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 32,
          }}
        >
          <Link href="/" style={{ textDecoration: "none", color: "var(--ink)" }}>
            <Logo size={20} />
          </Link>

          <nav
            className="gl-nav"
            style={{ display: "flex", alignItems: "center", gap: 4 }}
          >
            {links.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.id}
                  href={l.href}
                  style={{
                    padding: "8px 14px",
                    fontSize: 14,
                    fontWeight: 450 as unknown as number,
                    color: active ? "var(--forest)" : "var(--ink-body)",
                    textDecoration: "none",
                    position: "relative",
                  }}
                >
                  {t(l.id)}
                  {active && (
                    <span
                      style={{
                        position: "absolute",
                        bottom: -2,
                        left: 14,
                        right: 14,
                        height: 1,
                        background: "var(--forest)",
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {telHref && (
              <a
                href={telHref}
                className="gl-header-phone"
                style={{
                  display: "none",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  color: "var(--forest)",
                  textDecoration: "none",
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.02em",
                }}
                aria-label={`Call ${phone}`}
              >
                <span aria-hidden>☎</span>
                {phone}
              </a>
            )}
            <LocaleSwitcher />
            <Button href="/#quote" size="sm">
              {tCta("getQuote")}
            </Button>
          </div>
        </div>
      </header>
      {telHref && (
        <a
          href={telHref}
          className="gl-mobile-call"
          aria-label={`Call ${phone}`}
          style={{
            display: "none",
            position: "fixed",
            right: 16,
            bottom: 16,
            zIndex: 40,
            padding: "14px 18px",
            background: "var(--forest)",
            color: "#FBF9F4",
            borderRadius: 999,
            boxShadow: "0 6px 24px rgba(0,0,0,0.2)",
            textDecoration: "none",
            fontSize: 14,
            fontWeight: 500,
            alignItems: "center",
            gap: 8,
          }}
        >
          <span aria-hidden style={{ fontSize: 16 }}>☎</span>
          {phone}
        </a>
      )}
    </>
  );
}
