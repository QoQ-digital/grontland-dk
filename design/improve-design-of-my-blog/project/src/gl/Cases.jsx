/* Cases — filterable index */

const GLCases = () => {
  const filters = ["All", "Renovation", "Construction", "Landscaping", "Terraces"];
  const types = ["All", "Apartment", "House", "Commercial", "Garden"];
  const cases = [
    { t: "Townhouse refurbishment", loc: "Østerbro · Copenhagen", cat: "Renovation", type: "House", year: "2025", area: "186 m²", tone: "leaf" },
    { t: "Summer cottage extension", loc: "Tisvilde", cat: "Construction", type: "House", year: "2025", area: "92 m²", tone: "sand" },
    { t: "Courtyard garden", loc: "Frederiksberg", cat: "Landscaping", type: "Garden", year: "2024", area: "320 m²", tone: "leaf" },
    { t: "Loft apartment, full renovation", loc: "Nørrebro", cat: "Renovation", type: "Apartment", year: "2024", area: "104 m²", tone: "sand" },
    { t: "Office headquarters interior", loc: "Vesterbro", cat: "Renovation", type: "Commercial", year: "2024", area: "640 m²", tone: "leaf" },
    { t: "Pergola & outdoor kitchen", loc: "Hellerup", cat: "Terraces", type: "Garden", year: "2024", area: "48 m²", tone: "sand" },
    { t: "Listed building restoration", loc: "Indre By", cat: "Renovation", type: "Apartment", year: "2023", area: "138 m²", tone: "leaf" },
    { t: "Detached new build", loc: "Holte", cat: "Construction", type: "House", year: "2023", area: "245 m²", tone: "sand" },
  ];

  return (
    <div style={{ background: "var(--bg)" }}>
      <GLHeader active="cases" />

      <section style={{ padding: "80px 40px 32px", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <GLEyebrow num="↘">Cases</GLEyebrow>
              <h1 className="serif" style={{ fontSize: 80, lineHeight: 1.05, margin: "20px 0 0", fontWeight: 400, letterSpacing: "-0.02em", paddingBottom: "0.1em" }}>
                240 finished projects, <em style={{ color: "var(--forest)" }}>so far</em>.
              </h1>
            </div>
            <div className="mono" style={{ fontSize: 12, color: "var(--ink-mute)", letterSpacing: "0.1em" }}>
              SHOWING 8 OF 240
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section style={{ borderBottom: "1px solid var(--line)", padding: "22px 40px", background: "var(--bg-elev)", position: "sticky", top: 65, zIndex: 5 }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
            <div>
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-mute)", letterSpacing: "0.12em", marginRight: 12 }}>SERVICE</span>
              <span style={{ display: "inline-flex", gap: 6 }}>
                {filters.map((f, i) => (
                  <button key={f} style={{
                    padding: "6px 12px", fontSize: 13,
                    background: i === 0 ? "var(--forest)" : "transparent",
                    color: i === 0 ? "#FBF9F4" : "var(--ink-body)",
                    border: "1px solid " + (i === 0 ? "var(--forest)" : "var(--line-2)"),
                    borderRadius: 999, cursor: "pointer", fontFamily: "inherit",
                  }}>{f}</button>
                ))}
              </span>
            </div>
            <div>
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-mute)", letterSpacing: "0.12em", marginRight: 12 }}>TYPE</span>
              <span style={{ display: "inline-flex", gap: 6 }}>
                {types.map((f, i) => (
                  <button key={f} style={{
                    padding: "6px 12px", fontSize: 13,
                    background: "transparent",
                    color: "var(--ink-body)",
                    border: "1px solid var(--line-2)",
                    borderRadius: 999, cursor: "pointer", fontFamily: "inherit",
                  }}>{f}</button>
                ))}
              </span>
            </div>
          </div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-mute)" }}>
            <button style={{ background: "transparent", border: 0, color: "var(--forest)", cursor: "pointer", fontFamily: "inherit", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase" }}>↑ Newest</button>
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 28 }}>
          {cases.map((c, i) => (
            <a key={c.t} href="#case-detail" style={{ textDecoration: "none", color: "var(--ink)", display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ position: "relative" }}>
                {/* Mini before/after split */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
                  <GLPlaceholder label="before" tone={i % 2 ? "sand" : "leaf"} height={300} />
                  <GLPlaceholder label="after" tone={i % 2 ? "leaf" : "sand"} height={300} />
                </div>
                <span className="mono" style={{ position: "absolute", top: 16, left: 16, padding: "4px 10px", background: "rgba(27,38,32,0.85)", color: "#FBF9F4", fontSize: 10, letterSpacing: "0.1em" }}>
                  ● {c.cat.toUpperCase()}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 12, alignItems: "baseline" }}>
                <h3 className="serif" style={{ margin: 0, fontSize: 28, lineHeight: 1.1, fontWeight: 400 }}>{c.t}</h3>
                <span className="mono" style={{ fontSize: 11, color: "var(--ink-mute)" }}>{c.year}</span>
              </div>
              <div style={{ display: "flex", gap: 16, fontSize: 13, color: "var(--ink-body)", flexWrap: "wrap" }}>
                <span>{c.loc}</span>
                <span style={{ color: "var(--line-2)" }}>·</span>
                <span>{c.type}</span>
                <span style={{ color: "var(--line-2)" }}>·</span>
                <span>{c.area}</span>
              </div>
            </a>
          ))}
        </div>

        <div style={{ marginTop: 64, display: "flex", justifyContent: "center" }}>
          <GLButton variant="secondary" size="lg" icon={false}>Load more cases</GLButton>
        </div>
      </section>

      <GLFooter />
    </div>
  );
};

window.GLCases = GLCases;
