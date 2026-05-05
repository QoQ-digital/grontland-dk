/* Service Detail — e.g. Renovation */

const GLServiceDetail = () => {
  return (
    <div style={{ background: "var(--bg)" }}>
      <GLHeader active="services" />

      {/* Crumb + hero */}
      <section style={{ padding: "40px 40px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-mute)", textTransform: "uppercase" }}>
            <a href="#" style={{ color: "var(--ink-mute)", textDecoration: "none" }}>Services</a>  /  <span style={{ color: "var(--forest)" }}>Renovation</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "end", padding: "60px 0 80px" }}>
            <div>
              <GLEyebrow num="01">Renovation</GLEyebrow>
              <h1 className="serif" style={{ fontSize: 80, lineHeight: 1.05, margin: "20px 0 0", fontWeight: 400, letterSpacing: "-0.02em", paddingBottom: "0.1em" }}>
                Apartments &<br/>homes, <em style={{ color: "var(--forest)" }}>refined</em>.
              </h1>
              <p style={{ marginTop: 28, fontSize: 18, color: "var(--ink-body)", lineHeight: 1.55, maxWidth: 480 }}>
                We treat each renovation as one continuous craft — survey, plan, execute, document. Our crews handle every trade, so detail and timeline stay in one pair of hands.
              </p>
            </div>
            <GLPlaceholder label="renovation · finished kitchen" tone="leaf" ratio="4 / 3" />
          </div>
        </div>
      </section>

      {/* The process — step by step */}
      <section style={{ background: "var(--bg-elev)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", padding: "100px 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <GLEyebrow num="↘">The process</GLEyebrow>
          <GLDisplay size={56} style={{ marginTop: 16, maxWidth: 720 }}>Six steps, no <em>surprises</em>.</GLDisplay>

          <div style={{ marginTop: 64, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, borderLeft: "1px solid var(--line)", borderTop: "1px solid var(--line)" }}>
            {[
              { n: "01", t: "Site visit & survey", d: "We walk through, measure and listen. You receive a written summary within three days.", img: "site survey" },
              { n: "02", t: "Concept & quote", d: "A clear scope, fixed price range and a recommended team — broken down trade by trade.", img: "concept boards" },
              { n: "03", t: "Drawings & permits", d: "Plans, elevations, materials. We file and track all permits with the local authority.", img: "drawings" },
              { n: "04", t: "Demolition & rough-in", d: "Careful protection of stairs and neighbours. Daily clean-up. Photo report twice a week.", img: "rough-in" },
              { n: "05", t: "Finish & install", d: "Cabinetry, tile, paint, lighting — installed by craftsmen we've worked with for years.", img: "finishing" },
              { n: "06", t: "Walkthrough & 5-yr care", d: "Punch list, handover binder, 5-year service plan. We answer the phone after the keys turn.", img: "handover" },
            ].map(s => (
              <div key={s.n} style={{ borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", background: "var(--bg-card)" }}>
                <GLPlaceholder label={s.img} tone={s.n === "04" ? "sand" : "leaf"} height={200} />
                <div style={{ padding: "24px 24px 28px" }}>
                  <div className="mono" style={{ fontSize: 11, color: "var(--forest)", letterSpacing: "0.14em" }}>{s.n}</div>
                  <h3 className="serif" style={{ margin: "10px 0 8px", fontSize: 26, fontWeight: 400 }}>{s.t}</h3>
                  <p style={{ margin: 0, fontSize: 14, color: "var(--ink-body)", lineHeight: 1.55 }}>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us — short */}
      <section style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 80 }}>
          <div>
            <GLEyebrow num="↘">Why Grønt Land</GLEyebrow>
            <GLDisplay size={48} style={{ marginTop: 16 }}>Specifically for <em>renovation</em>.</GLDisplay>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
            {[
              { t: "One responsible craftsperson", d: "Every project has a single foreman who is on site daily and reachable directly." },
              { t: "Lived-in homes welcomed", d: "Dust walls, agreed quiet hours, weekly cleaning — we work without disrupting your life." },
              { t: "Materials we'd live with", d: "Solid woods, real stone, low-VOC finishes. We publish the full materials list before we start." },
              { t: "Warranty in writing", d: "5-year workmanship warranty on every renovation, beyond the Danish AB18 standard." },
            ].map(p => (
              <div key={p.t} style={{ borderTop: "1px solid var(--ink)", paddingTop: 18 }}>
                <h4 style={{ margin: "0 0 10px", fontSize: 17, fontWeight: 500 }}>{p.t}</h4>
                <p style={{ margin: 0, fontSize: 14, color: "var(--ink-body)", lineHeight: 1.55 }}>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inline contact form */}
      <section style={{ background: "var(--leaf-tint)", borderTop: "1px solid var(--moss-soft)", padding: "100px 40px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <GLEyebrow num="↘">Start a renovation</GLEyebrow>
            <GLDisplay size={56} style={{ marginTop: 16 }}>Tell us about<br/>the <em>space</em>.</GLDisplay>
            <p style={{ marginTop: 20, fontSize: 16, color: "var(--ink-body)", lineHeight: 1.55, maxWidth: 380 }}>
              We'll come back within 24 hours with a first range and the next step.
            </p>
          </div>
          <form style={{ display: "flex", flexDirection: "column", gap: 14 }} onSubmit={(e) => e.preventDefault()}>
            <input style={inpDetail} placeholder="Name" />
            <input style={inpDetail} placeholder="Phone or email" />
            <input style={inpDetail} placeholder="Postcode · area (m²)" />
            <textarea rows={3} style={{ ...inpDetail, fontFamily: "inherit", resize: "vertical" }} placeholder="A short description of the renovation…" />
            <GLButton size="lg" style={{ alignSelf: "flex-start", marginTop: 6 }}>Request a quote</GLButton>
          </form>
        </div>
      </section>

      <GLFooter />
    </div>
  );
};

const inpDetail = {
  width: "100%", padding: "14px 16px",
  border: "1px solid var(--moss-soft)", borderRadius: 4,
  background: "#FBF9F4", fontFamily: "inherit", fontSize: 14,
  outline: 0, color: "var(--ink)",
};

window.GLServiceDetail = GLServiceDetail;
