/* Design System overview */

const Swatch = ({ name, hex, role, dark }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    <div style={{ background: hex, height: 88, borderRadius: 4, border: "1px solid var(--line)" }} />
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
      <span style={{ color: dark ? "var(--ink)" : "var(--ink-body)" }}>{name}</span>
      <span className="mono" style={{ color: "var(--ink-mute)" }}>{hex}</span>
    </div>
    <div className="mono" style={{ fontSize: 10, color: "var(--ink-mute)", letterSpacing: "0.06em", textTransform: "uppercase" }}>{role}</div>
  </div>
);

const TypeRow = ({ label, sample, font, size, weight = 400, lh = 1.2, ls = "0", className }) => (
  <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 32, padding: "20px 0", borderBottom: "1px solid var(--line)", alignItems: "baseline" }}>
    <div>
      <div style={{ fontSize: 13, color: "var(--ink)" }}>{label}</div>
      <div className="mono" style={{ fontSize: 11, color: "var(--ink-mute)", marginTop: 4 }}>{font} · {size}/{Math.round(size*lh)} · {weight}</div>
    </div>
    <div className={className} style={{ fontSize: size, fontWeight: weight, lineHeight: lh, letterSpacing: ls, color: "var(--ink)" }}>
      {sample}
    </div>
  </div>
);

const GLDesignSystem = () => {
  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", padding: "0 0 80px" }}>
      {/* Title block */}
      <div style={{ borderBottom: "1px solid var(--line)", padding: "60px 64px" }}>
        <GLEyebrow num="00">The Foundation</GLEyebrow>
        <h1 className="serif" style={{ margin: "16px 0 0", fontSize: 80, lineHeight: 1.05, letterSpacing: "-0.02em", fontWeight: 400, maxWidth: 900, paddingBottom: "0.1em" }}>
          Design system, <em>quietly Nordic</em>.
        </h1>
        <p style={{ marginTop: 24, maxWidth: 640, fontSize: 17, color: "var(--ink-body)", lineHeight: 1.55 }}>
          A restrained palette of forest greens, warm sand and matte off-white. Editorial serif headlines paired with a precise sans for navigation and body. Built to make full-bleed photography do the heavy lifting.
        </p>
      </div>

      {/* Colors */}
      <section style={{ padding: "60px 64px", borderBottom: "1px solid var(--line)" }}>
        <GLEyebrow num="01">Color</GLEyebrow>
        <h2 className="serif" style={{ margin: "12px 0 36px", fontSize: 36, fontWeight: 400 }}>Natural, light, green-led</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 20, marginBottom: 40 }}>
          <Swatch name="Forest" hex="#2A3F32" role="Primary · ink" />
          <Swatch name="Forest 2" hex="#3D5A47" role="Primary hover" />
          <Swatch name="Moss" hex="#6B8C6F" role="Accent" />
          <Swatch name="Moss soft" hex="#B8CCB5" role="Accent tint" />
          <Swatch name="Leaf tint" hex="#EDF1E7" role="Surface · soft" />
          <Swatch name="Clay" hex="#B5704A" role="Highlight · rare" />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 20 }}>
          <Swatch name="Off-white" hex="#F4F1EA" role="Background" />
          <Swatch name="Bone" hex="#FBF9F4" role="Elevated" />
          <Swatch name="Sand" hex="#E8E1D2" role="Surface · sand" />
          <Swatch name="Sand deep" hex="#D4CAB2" role="Border · sand" />
          <Swatch name="Ink" hex="#1B2620" role="Text · primary" />
          <Swatch name="Ink body" hex="#4A5650" role="Text · body" />
        </div>
      </section>

      {/* Type */}
      <section style={{ padding: "60px 64px", borderBottom: "1px solid var(--line)" }}>
        <GLEyebrow num="02">Typography</GLEyebrow>
        <h2 className="serif" style={{ margin: "12px 0 36px", fontSize: 36, fontWeight: 400 }}>Instrument Serif × Inter</h2>

        <TypeRow label="Display / Hero" className="serif" sample="Crafted for the long Nordic light." font="Instrument Serif" size={72} lh={1.05} ls="-0.02em" />
        <TypeRow label="Display / Section" className="serif" sample="Patient, considered building." font="Instrument Serif" size={48} lh={1.1} ls="-0.015em" />
        <TypeRow label="H3 / Card" sample="Every detail, surveyed twice." font="Inter" size={22} weight={500} lh={1.3} ls="-0.005em" />
        <TypeRow label="Body / Lead" sample="A lead paragraph carries the proposition; it is generous, but it does not waste a word." font="Inter" size={18} weight={400} lh={1.55} />
        <TypeRow label="Body / Default" sample="Body copy stays at 15 px on this site. It is short by policy — most ideas can be said in fewer sentences than we think." font="Inter" size={15} weight={400} lh={1.6} />
        <TypeRow label="Eyebrow / Mono" className="mono" sample="01 — RENOVATION · ESTABLISHED 2014" font="JetBrains Mono" size={11} weight={500} lh={1.4} ls="0.14em" />
      </section>

      {/* Components */}
      <section style={{ padding: "60px 64px", borderBottom: "1px solid var(--line)" }}>
        <GLEyebrow num="03">Components</GLEyebrow>
        <h2 className="serif" style={{ margin: "12px 0 36px", fontSize: 36, fontWeight: 400 }}>Buttons, badges, inputs</h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          <div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-mute)", marginBottom: 18 }}>Buttons</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
              <GLButton size="lg">Get a quote</GLButton>
              <GLButton variant="secondary">View cases</GLButton>
              <GLButton variant="ghost" icon={false}>Learn more</GLButton>
              <GLButton variant="light" size="sm">EN / DA</GLButton>
            </div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-mute)", marginBottom: 18 }}>Badges</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
              <GLBadge>Renovation</GLBadge>
              <GLBadge tone="sand">Construction</GLBadge>
              <GLBadge tone="dark">Featured</GLBadge>
              <GLBadge tone="ghost">Draft</GLBadge>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          <div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-mute)", marginBottom: 18 }}>Input</div>
            <label style={{ display: "block", fontSize: 12, color: "var(--ink-mute)", marginBottom: 6 }}>Email address</label>
            <input placeholder="your@email.dk" defaultValue="" style={{ width: "100%", padding: "12px 16px", border: "1px solid var(--line-2)", borderRadius: 4, background: "var(--bg-elev)", fontFamily: "inherit", fontSize: 14, outline: 0 }} />
          </div>
          <div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-mute)", marginBottom: 18 }}>Pill input (newsletter)</div>
            <div style={{ display: "flex", border: "1px solid var(--line-2)", borderRadius: 999, overflow: "hidden", background: "var(--bg-elev)" }}>
              <input placeholder="your@email.dk" style={{ flex: 1, background: "transparent", border: 0, outline: 0, padding: "12px 18px", fontSize: 14, fontFamily: "inherit" }} />
              <button style={{ background: "var(--forest)", color: "#FBF9F4", border: 0, padding: "0 22px", cursor: "pointer", fontSize: 14 }}>Subscribe →</button>
            </div>
          </div>
        </div>
      </section>

      {/* Spacing & grid */}
      <section style={{ padding: "60px 64px" }}>
        <GLEyebrow num="04">Layout</GLEyebrow>
        <h2 className="serif" style={{ margin: "12px 0 36px", fontSize: 36, fontWeight: 400 }}>Generous columns, full-bleed photography</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 8, padding: 16, background: "var(--leaf-tint)", border: "1px solid var(--moss-soft)", borderRadius: 4 }}>
          {Array.from({length: 12}).map((_, i) => (
            <div key={i} style={{ height: 80, background: "var(--moss-soft)", opacity: 0.6, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span className="mono" style={{ fontSize: 10, color: "var(--forest)" }}>{i+1}</span>
            </div>
          ))}
        </div>
        <div className="mono" style={{ marginTop: 16, fontSize: 12, color: "var(--ink-mute)", display: "flex", gap: 32 }}>
          <span>MAX-WIDTH 1320</span>
          <span>GUTTER 24</span>
          <span>SECTION ↕ 96–160</span>
          <span>RADIUS 4 / 8 / 16</span>
        </div>
      </section>
    </div>
  );
};

window.GLDesignSystem = GLDesignSystem;
