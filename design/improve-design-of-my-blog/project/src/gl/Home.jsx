/* Home — Grønt Land DK */

const BeforeAfter = ({ height = 380 }) => {
  const [pos, setPos] = React.useState(52);
  return (
    <div style={{ position: "relative", height, overflow: "hidden", borderRadius: 4, userSelect: "none" }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos(Math.max(4, Math.min(96, ((e.clientX - r.left) / r.width) * 100)));
      }}>
      <GLPlaceholder label="AFTER · finished interior" tone="leaf" height={height} />
      <div style={{ position: "absolute", inset: 0, width: pos + "%", overflow: "hidden" }}>
        <GLPlaceholder label="BEFORE · existing condition" tone="sand" height={height} style={{ width: (100/pos) * 100 + "%", minWidth: "100%" }} />
      </div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: pos + "%", width: 2, background: "#FBF9F4", pointerEvents: "none", boxShadow: "0 0 0 1px rgba(0,0,0,0.1)" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 36, height: 36, borderRadius: 999, background: "#FBF9F4", border: "1px solid var(--line-2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "var(--forest)" }}>
          ⇆
        </div>
      </div>
      <span className="mono" style={{ position: "absolute", top: 16, left: 16, padding: "4px 10px", background: "rgba(27,38,32,0.7)", color: "#FBF9F4", fontSize: 10, letterSpacing: "0.1em" }}>BEFORE</span>
      <span className="mono" style={{ position: "absolute", top: 16, right: 16, padding: "4px 10px", background: "rgba(27,38,32,0.7)", color: "#FBF9F4", fontSize: 10, letterSpacing: "0.1em" }}>AFTER</span>
    </div>
  );
};

const GLHome = () => {
  return (
    <div style={{ background: "var(--bg)" }}>
      <GLHeader active="home" />

      {/* Hero */}
      <section style={{ position: "relative", padding: "0 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "80px 0 40px", display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 60, alignItems: "end" }}>
          <div>
            <GLEyebrow num="EST. 2014">Renovation · Construction · Landscape</GLEyebrow>
            <h1 className="serif" style={{ margin: "28px 0 0", fontSize: 104, lineHeight: 1.05, letterSpacing: "-0.025em", fontWeight: 400, color: "var(--ink)", paddingBottom: "0.1em" }}>
              Patient<br/>building, <em style={{ color: "var(--forest)" }}>rooted</em><br/>in the North.
            </h1>
            <p style={{ marginTop: 36, fontSize: 19, lineHeight: 1.5, color: "var(--ink-body)", maxWidth: 480 }}>
              We renovate apartments, build houses and shape gardens around Copenhagen — with the calm and care that good craft requires.
            </p>
            <div style={{ marginTop: 36, display: "flex", gap: 12, alignItems: "center" }}>
              <GLButton size="lg">Get a free quote</GLButton>
              <GLButton variant="secondary" size="lg">See our work</GLButton>
            </div>
            <div style={{ marginTop: 56, display: "flex", gap: 48, alignItems: "flex-start" }}>
              {[
                { n: "11", l: "Years in Denmark" },
                { n: "240+", l: "Finished projects" },
                { n: "98%", l: "On time, on budget" },
              ].map(s => (
                <div key={s.l}>
                  <div className="serif" style={{ fontSize: 44, lineHeight: 1, color: "var(--forest)" }}>{s.n}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-mute)", marginTop: 6, letterSpacing: "0.04em", textTransform: "uppercase" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <GLPlaceholder label="hero · finished living room, north light" tone="leaf" ratio="4 / 5" />
            <div style={{ position: "absolute", left: -32, bottom: 32, background: "var(--bg-card)", padding: 20, borderRadius: 4, boxShadow: "var(--shadow-2)", maxWidth: 280, border: "1px solid var(--line)" }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: "0.12em", color: "var(--forest)", marginBottom: 8 }}>● ON SITE NOW</div>
              <div style={{ fontSize: 14, lineHeight: 1.45, color: "var(--ink)" }}>
                Townhouse refurbishment in Østerbro — week 6 of 14.
              </div>
              <div style={{ marginTop: 12, height: 4, background: "var(--leaf-tint)", borderRadius: 999, overflow: "hidden" }}>
                <div style={{ width: "42%", height: "100%", background: "var(--moss)" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services band */}
      <section id="services" style={{ borderTop: "1px solid var(--line)", marginTop: 100 }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "80px 40px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56 }}>
            <div>
              <GLEyebrow num="01">What we do</GLEyebrow>
              <GLDisplay size={56} style={{ marginTop: 16, maxWidth: 720 }}>
                Four crafts, <em>one studio</em>.
              </GLDisplay>
            </div>
            <a href="#services" style={{ color: "var(--forest)", textDecoration: "none", fontSize: 14, display: "inline-flex", alignItems: "center", gap: 8 }}>
              All services <span>↗</span>
            </a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, borderTop: "1px solid var(--line)", borderLeft: "1px solid var(--line)" }}>
            {[
              { n: "01", t: "Renovation", d: "Apartments and homes — kitchens, bathrooms, full interiors.", tone: "leaf" },
              { n: "02", t: "Construction", d: "New builds and major extensions for houses and summer cottages.", tone: "sand" },
              { n: "03", t: "Landscaping", d: "Gardens, planting plans, paving, decks and outdoor rooms.", tone: "leaf" },
              { n: "04", t: "Terraces / Outdoor", d: "Decks, pergolas, outdoor kitchens and seating areas.", tone: "sand" },
            ].map((s) => (
              <a key={s.n} href="#service-detail" style={{
                display: "flex", flexDirection: "column",
                borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)",
                textDecoration: "none", color: "var(--ink)",
                background: "var(--bg-elev)",
                transition: "background .25s",
              }}>
                <GLPlaceholder label={s.t.toLowerCase()} tone={s.tone} height={220} />
                <div style={{ padding: "24px 22px 28px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div className="mono" style={{ fontSize: 11, color: "var(--ink-mute)", letterSpacing: "0.1em" }}>{s.n}</div>
                  <h3 className="serif" style={{ margin: "12px 0 10px", fontSize: 28, fontWeight: 400 }}>{s.t}</h3>
                  <p style={{ fontSize: 14, color: "var(--ink-body)", lineHeight: 1.55, margin: 0, flex: 1 }}>{s.d}</p>
                  <span style={{ marginTop: 18, color: "var(--forest)", fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6 }}>
                    Read more <span>→</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section style={{ background: "var(--bg-deep)", color: "#F4F1EA", padding: "100px 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 80, alignItems: "center" }}>
            <div>
              <GLEyebrow num="02" style={{ color: "#9FAFA4" }}>Before & after</GLEyebrow>
              <h2 className="serif" style={{ margin: "16px 0 24px", fontSize: 64, fontWeight: 400, lineHeight: 1.05, color: "#FBF9F4" }}>
                The honest review<br/>is in the <em>walls</em>.
              </h2>
              <p style={{ fontSize: 17, lineHeight: 1.55, color: "#C4CDC7", maxWidth: 420 }}>
                Drag the slider. Each project is documented end‑to‑end — the dust, the careful planning, the day the keys go back to the owner.
              </p>
              <div style={{ marginTop: 32, display: "flex", gap: 12 }}>
                <GLButton variant="primary" style={{ background: "#FBF9F4", color: "var(--forest)", border: "1px solid #FBF9F4" }}>Browse cases</GLButton>
              </div>
            </div>
            <BeforeAfter height={460} />
          </div>
        </div>
      </section>

      {/* Get a quote */}
      <section id="quote" style={{ padding: "120px 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <div>
            <GLEyebrow num="03">Quick quote</GLEyebrow>
            <GLDisplay size={64} style={{ marginTop: 16 }}>A free estimate<br/>in <em>24 hours</em>.</GLDisplay>
            <p style={{ marginTop: 20, fontSize: 17, color: "var(--ink-body)", maxWidth: 460, lineHeight: 1.55 }}>
              Tell us what you'd like to build, renovate or grow. We answer with a transparent budget range and a recommended next step — no obligation.
            </p>
            <div style={{ marginTop: 36, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { l: "We respond within 24 hours" },
                { l: "Site visit included for projects above 80 m²" },
                { l: "Fixed‑price option after the survey" },
              ].map(i => (
                <div key={i.l} style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 14, color: "var(--ink)" }}>
                  <span style={{ width: 18, height: 18, borderRadius: 999, background: "var(--leaf-tint)", border: "1px solid var(--moss-soft)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "var(--forest)", fontSize: 11 }}>✓</span>
                  {i.l}
                </div>
              ))}
            </div>
          </div>

          <form style={{ background: "var(--bg-elev)", border: "1px solid var(--line)", padding: 32, borderRadius: 8, display: "flex", flexDirection: "column", gap: 18 }}
            onSubmit={(e) => e.preventDefault()}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", color: "var(--forest)" }}>01 — PROJECT TYPE</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              {["Renovation","Construction","Landscape","Terrace"].map((t, i) => (
                <label key={t} style={{
                  padding: "12px 10px", textAlign: "center", fontSize: 13,
                  border: "1px solid var(--line-2)", borderRadius: 4, cursor: "pointer",
                  background: i === 0 ? "var(--forest)" : "var(--bg-card)",
                  color: i === 0 ? "#FBF9F4" : "var(--ink)",
                }}>{t}</label>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <div style={{ fontSize: 11, color: "var(--ink-mute)", marginBottom: 6, letterSpacing: "0.06em", textTransform: "uppercase" }}>Name</div>
                <input style={inp} placeholder="Lars Jensen" />
              </div>
              <div>
                <div style={{ fontSize: 11, color: "var(--ink-mute)", marginBottom: 6, letterSpacing: "0.06em", textTransform: "uppercase" }}>Phone</div>
                <input style={inp} placeholder="+45 …" />
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "var(--ink-mute)", marginBottom: 6, letterSpacing: "0.06em", textTransform: "uppercase" }}>Postcode & area (m²)</div>
              <input style={inp} placeholder="2100  ·  85 m²" />
            </div>
            <div>
              <div style={{ fontSize: 11, color: "var(--ink-mute)", marginBottom: 6, letterSpacing: "0.06em", textTransform: "uppercase" }}>Tell us about the project</div>
              <textarea rows={3} style={{ ...inp, resize: "vertical", fontFamily: "inherit" }} placeholder="A brief description — what, when, any references…" />
            </div>
            <label style={{ display: "flex", gap: 10, fontSize: 12, color: "var(--ink-body)" }}>
              <input type="checkbox" defaultChecked /> I agree to the privacy policy & GDPR terms.
            </label>
            <GLButton size="lg" style={{ alignSelf: "flex-start" }}>Send request</GLButton>
          </form>
        </div>
      </section>

      <GLFooter />
    </div>
  );
};

const inp = {
  width: "100%", padding: "12px 14px",
  border: "1px solid var(--line-2)", borderRadius: 4,
  background: "var(--bg-card)", fontFamily: "inherit", fontSize: 14,
  outline: 0, color: "var(--ink)",
};

window.GLHome = GLHome;
