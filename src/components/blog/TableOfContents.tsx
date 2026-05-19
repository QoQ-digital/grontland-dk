"use client";

import * as React from "react";

type Heading = { id: string; text: string; level: 2 | 3 };

export default function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-100px 0px -60% 0px", threshold: [0, 1] },
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav
      aria-label="Table of contents"
      style={{
        position: "sticky",
        top: 100,
        fontSize: 13,
        borderLeft: "1px solid var(--line)",
        paddingLeft: 16,
      }}
    >
      <div
        className="mono"
        style={{
          fontSize: 10,
          letterSpacing: "0.12em",
          color: "var(--ink-mute)",
          textTransform: "uppercase",
          marginBottom: 14,
        }}
      >
        On this page
      </div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {headings.map((h) => (
          <li
            key={h.id}
            style={{
              paddingLeft: h.level === 3 ? 14 : 0,
              marginBottom: 8,
            }}
          >
            <a
              href={`#${h.id}`}
              style={{
                color: active === h.id ? "var(--forest)" : "var(--ink-body)",
                textDecoration: "none",
                fontWeight: active === h.id ? 500 : 400,
                lineHeight: 1.4,
              }}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
