"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo, Button } from "./atoms";
import { useLocale } from "./LocaleProvider";

const links = [
  { id: "services", label: "Services", href: "/services" },
  { id: "cases", label: "Cases", href: "/cases" },
  { id: "about", label: "About Us", href: "/about" },
  { id: "contractors", label: "For Contractors", href: "/for-contractors" },
  { id: "contacts", label: "Contacts", href: "/contacts" },
];

export default function Header() {
  const pathname = usePathname() ?? "/";
  const { locale, setLocale } = useLocale();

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
                {l.label}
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
          <div
            className="mono"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              fontSize: 11,
              color: "var(--ink-mute)",
              border: "1px solid var(--line-2)",
              borderRadius: 999,
              padding: "4px 10px",
              cursor: "pointer",
              userSelect: "none",
            }}
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLocale("EN")}
              style={{
                background: "transparent",
                border: 0,
                font: "inherit",
                color: locale === "EN" ? "var(--forest)" : "inherit",
                fontWeight: locale === "EN" ? 600 : 400,
                cursor: "pointer",
                padding: 0,
              }}
            >
              EN
            </button>
            <span style={{ opacity: 0.4 }}>/</span>
            <button
              type="button"
              onClick={() => setLocale("DA")}
              style={{
                background: "transparent",
                border: 0,
                font: "inherit",
                color: locale === "DA" ? "var(--forest)" : "inherit",
                fontWeight: locale === "DA" ? 600 : 400,
                cursor: "pointer",
                padding: 0,
              }}
            >
              DA
            </button>
          </div>
          <Button href="/#quote" size="sm">
            Get a quote
          </Button>
        </div>
      </div>
    </header>
  );
}
