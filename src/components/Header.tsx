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

export default function Header() {
  const t = useTranslations("nav");
  const tCta = useTranslations("cta");
  const pathname = usePathname() ?? "/";
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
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
          <LocaleSwitcher />
          <Button href="/#quote" size="sm">
            {tCta("getQuote")}
          </Button>
        </div>
      </div>
    </header>
  );
}
