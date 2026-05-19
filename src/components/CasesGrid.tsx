"use client";

import * as React from "react";
import Link from "next/link";
import { Container, Placeholder, Button } from "./atoms";
import type { CaseView as Case } from "@/lib/content";

const FILTERS = [
  "All",
  "Renovation",
  "Construction",
  "Landscaping",
  "Terraces",
] as const;
const TYPES = ["All", "Apartment", "House", "Commercial", "Garden"] as const;

type Filter = (typeof FILTERS)[number];
type TypeFilter = (typeof TYPES)[number];

export default function CasesGrid({ cases }: { cases: Case[] }) {
  const [filter, setFilter] = React.useState<Filter>("All");
  const [type, setType] = React.useState<TypeFilter>("All");

  const filtered = cases.filter(
    (c) =>
      (filter === "All" || c.cat === filter) &&
      (type === "All" || c.type === type)
  );

  return (
    <>
      <section
        style={{
          borderBottom: "1px solid var(--line)",
          padding: "22px 40px",
          background: "var(--bg-elev)",
          position: "sticky",
          top: 65,
          zIndex: 5,
        }}
        className="gl-padding-x"
      >
        <Container
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 32,
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 32,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <div>
              <span
                className="mono"
                style={{
                  fontSize: 11,
                  color: "var(--ink-mute)",
                  letterSpacing: "0.12em",
                  marginRight: 12,
                }}
              >
                SERVICE
              </span>
              <span style={{ display: "inline-flex", gap: 6, flexWrap: "wrap" }}>
                {FILTERS.map((f) => {
                  const active = filter === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFilter(f)}
                      style={{
                        padding: "6px 12px",
                        fontSize: 13,
                        background: active ? "var(--forest)" : "transparent",
                        color: active ? "#FBF9F4" : "var(--ink-body)",
                        border:
                          "1px solid " + (active ? "var(--forest)" : "var(--line-2)"),
                        borderRadius: 999,
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      {f}
                    </button>
                  );
                })}
              </span>
            </div>
            <div>
              <span
                className="mono"
                style={{
                  fontSize: 11,
                  color: "var(--ink-mute)",
                  letterSpacing: "0.12em",
                  marginRight: 12,
                }}
              >
                TYPE
              </span>
              <span style={{ display: "inline-flex", gap: 6, flexWrap: "wrap" }}>
                {TYPES.map((f) => {
                  const active = type === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setType(f)}
                      style={{
                        padding: "6px 12px",
                        fontSize: 13,
                        background: active ? "var(--forest)" : "transparent",
                        color: active ? "#FBF9F4" : "var(--ink-body)",
                        border:
                          "1px solid " + (active ? "var(--forest)" : "var(--line-2)"),
                        borderRadius: 999,
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      {f}
                    </button>
                  );
                })}
              </span>
            </div>
          </div>
          <div
            className="mono"
            style={{ fontSize: 12, color: "var(--ink-mute)" }}
          >
            <button
              type="button"
              style={{
                background: "transparent",
                border: 0,
                color: "var(--forest)",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 12,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              ↑ Newest
            </button>
          </div>
        </Container>
      </section>

      <section style={{ padding: "60px 40px" }} className="gl-padding-x">
        <Container
          className="gl-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 28,
          }}
        >
          {filtered.map((c, i) => (
            <Link
              key={c.slug}
              href={`/cases/${c.slug}`}
              style={{
                textDecoration: "none",
                color: "var(--ink)",
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 4,
                  }}
                >
                  <Placeholder
                    label="before"
                    tone={i % 2 ? "sand" : "leaf"}
                    height={300}
                  />
                  <Placeholder
                    label="after"
                    tone={i % 2 ? "leaf" : "sand"}
                    height={300}
                  />
                </div>
                <span
                  className="mono"
                  style={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    padding: "4px 10px",
                    background: "rgba(27,38,32,0.85)",
                    color: "#FBF9F4",
                    fontSize: 10,
                    letterSpacing: "0.1em",
                  }}
                >
                  ● {c.cat.toUpperCase()}
                </span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: 12,
                  alignItems: "baseline",
                }}
              >
                <h3
                  className="serif"
                  style={{
                    margin: 0,
                    fontSize: 28,
                    lineHeight: 1.1,
                    fontWeight: 400,
                  }}
                >
                  {c.t}
                </h3>
                <span
                  className="mono"
                  style={{ fontSize: 11, color: "var(--ink-mute)" }}
                >
                  {c.year}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  fontSize: 13,
                  color: "var(--ink-body)",
                  flexWrap: "wrap",
                }}
              >
                <span>{c.loc}</span>
                <span style={{ color: "var(--line-2)" }}>·</span>
                <span>{c.type}</span>
                <span style={{ color: "var(--line-2)" }}>·</span>
                <span>{c.area}</span>
              </div>
            </Link>
          ))}
          {filtered.length === 0 && (
            <p
              style={{
                color: "var(--ink-mute)",
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "60px 0",
              }}
            >
              No cases match this filter yet.
            </p>
          )}
        </Container>

        <div
          style={{
            marginTop: 64,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Button variant="secondary" size="lg" icon={false}>
            Load more cases
          </Button>
        </div>
      </section>
    </>
  );
}
