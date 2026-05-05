/* Case Detail */

const GLCaseDetail = () => {
  return (
    <div style={{ background: "var(--bg)" }}>
      <GLHeader active="cases" />

      <section style={{ padding: "40px 40px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-mute)", textTransform: "uppercase" }}>
            <a href="#" style={{ color: "var(--ink-mute)", textDecoration: "none" }}>Cases</a>  /  Renovation  /  <span style={{ color: "var(--forest)" }}>Townhouse refurbishment</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 80, alignItems: "end", padding: "60px 0 60px" }}>
            <div>
              <GLBadge>Renovation</GLBadge>
              <h1 className="serif" style={{ fontSize: 80, lineHeight: 1.05, margin: "20px 0 0", fontWeight: 400, letterSpacing: "-0.02em", paddingBottom: "0.1em" }}>
                Townhouse refurbishment, <em style={{ color: "var(--forest)" }}>Østerbro</em>.
              </h1>
              <p style={{ marginTop: 28, fontSize: 18, color: "var(--ink-body)", lineHeight: 1.55, maxWidth: 580 }}>
                A four-storey 1908 townhouse, brought back without losing its memory. Original oak floors restored, kitchen rebuilt around a single window, garden re-planted for year-round green.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, fontSize: 13 }}>
              {[
                ["Year", "2025"], ["Area", "186 m²"],
                ["Duration", "14 weeks"], ["Trades", "9"],
                ["Architect", "Studio Vej"], ["Photographer", "M. Berg"],
              ].map(([k, v]) => (
                <div key={k} style={{ borderTop: "1px solid var(--ink)", paddingTop: 12 }}>
                  <div className="mono" style={{ fontSize: 10, letterSpacing: "0.1em", color: "var(--ink-mute)", textTransform: "uppercase" }}>{k}</div>
                  <div style={{ marginTop: 6, fontSize: 16 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero before/after slider (re-using one from Home if present) */}
          <div style={{ marginBottom: 20 }}>
            <GLPlaceholder label="hero · facade restored" tone="leaf" height={520} />
          </div>
        </div>
      </section>

      {/* Brief / Approach / Result */}
      <section style={{ padding: "100px 40px", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 56 }}>
          {[
            { n: "01", t: "Brief", d: "Modernise without erasing the building's quiet century. Add a working family kitchen, sound insulation between floors, and a garden that reads from the parlour window all year." },
            { n: "02", t: "Approach", d: "We worked one floor at a time, with a single foreman across all trades. Original oak was salvaged and re-laid; new joinery copies the cornice profiles found behind plaster." },
            { n: "03", t: "Result", d: "Delivered in 14 weeks, on budget. Energy rating moved from D to B. The owners moved back four days before Christmas, on the date promised at week one." },
          ].map(p => (
            <div key={p.n} style={{ borderTop: "1px solid var(--ink)", paddingTop: 24 }}>
              <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "var(--forest)" }}>{p.n}</div>
              <h3 className="serif" style={{ margin: "12px 0 16px", fontSize: 36, fontWeight: 400 }}>{p.t}</h3>
              <p style={{ margin: 0, fontSize: 15, color: "var(--ink-body)", lineHeight: 1.6 }}>{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Big gallery — masonry-ish */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <GLPlaceholder label="kitchen · finished" tone="leaf" height={520} />
          <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 24 }}>
            <GLPlaceholder label="oak floor detail" tone="sand" height={248} />
            <GLPlaceholder label="bathroom · marble" tone="leaf" height={248} />
          </div>
          <GLPlaceholder label="stair landing · north light" tone="sand" height={420} style={{ gridColumn: "span 2" }} />
          <GLPlaceholder label="garden after planting, may" tone="leaf" height={360} />
          <GLPlaceholder label="cornice restored" tone="sand" height={360} />
        </div>
      </section>

      {/* Quote band */}
      <section style={{ background: "var(--leaf-tint)", padding: "100px 40px", borderTop: "1px solid var(--moss-soft)" }}>
        <div style={{ maxWidth: 980, margin: "0 auto", textAlign: "center" }}>
          <span className="serif" style={{ fontSize: 80, color: "var(--moss)", lineHeight: 0.6 }}>“</span>
          <p className="serif" style={{ fontSize: 36, lineHeight: 1.25, fontWeight: 400, margin: "0 0 32px", letterSpacing: "-0.01em" }}>
            They handed us the keys on the date written in the contract. After eleven months of looking at builders, I want everyone to know that's still possible.
          </p>
          <div className="mono" style={{ fontSize: 12, letterSpacing: "0.14em", color: "var(--ink-mute)", textTransform: "uppercase" }}>
            Maria & Anders L.  ·  Owner  ·  Østerbro
          </div>
        </div>
      </section>

      {/* Next case */}
      <section style={{ padding: "80px 40px", borderTop: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          <a href="#" style={{ display: "block", textDecoration: "none", color: "var(--ink)" }}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-mute)" }}>← PREVIOUS</div>
            <h3 className="serif" style={{ margin: "10px 0 0", fontSize: 32, fontWeight: 400 }}>Loft apartment, full renovation</h3>
            <div style={{ fontSize: 13, color: "var(--ink-mute)", marginTop: 6 }}>Nørrebro · 2024</div>
          </a>
          <a href="#" style={{ display: "block", textDecoration: "none", color: "var(--ink)", textAlign: "right" }}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-mute)" }}>NEXT →</div>
            <h3 className="serif" style={{ margin: "10px 0 0", fontSize: 32, fontWeight: 400 }}>Summer cottage extension</h3>
            <div style={{ fontSize: 13, color: "var(--ink-mute)", marginTop: 6 }}>Tisvilde · 2025</div>
          </a>
        </div>
      </section>

      <GLFooter />
    </div>
  );
};

window.GLCaseDetail = GLCaseDetail;
