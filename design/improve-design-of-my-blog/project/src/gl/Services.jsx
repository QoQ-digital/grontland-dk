/* Services — overview index */

const GLServices = () => {
  const services = [
    { n: "01", t: "Renovation", desc: "Full and partial refurbishment of apartments and homes — kitchens, bathrooms, floors, windows.", tone: "leaf",
      bullets: ["Apartments & condos", "Single-family homes", "Listed buildings"] },
    { n: "02", t: "Construction", desc: "New houses, summer cottages and major extensions — from foundation to handover.", tone: "sand",
      bullets: ["New builds", "Extensions & dormers", "Energy upgrades"] },
    { n: "03", t: "Landscaping", desc: "Garden design and execution — planting, paving, drainage and lighting that reads year-round.", tone: "leaf",
      bullets: ["Garden design", "Planting plans", "Paths & paving"] },
    { n: "04", t: "Terraces / Outdoor", desc: "Decks, pergolas, outdoor kitchens and seating that extend the living room outside.", tone: "sand",
      bullets: ["Wood & composite decks", "Pergolas & shade", "Outdoor kitchens"] },
  ];

  return (
    <div style={{ background: "var(--bg)" }}>
      <GLHeader active="services" />

      <section style={{ padding: "80px 40px 40px", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <GLEyebrow num="↘">Services</GLEyebrow>
          <h1 className="serif" style={{ fontSize: 88, lineHeight: 1.05, margin: "20px 0 0", fontWeight: 400, letterSpacing: "-0.02em", maxWidth: 1100, paddingBottom: "0.1em" }}>
            Four crafts under <em style={{ color: "var(--forest)" }}>one roof</em>, finished to one standard.
          </h1>
          <p style={{ marginTop: 32, maxWidth: 600, fontSize: 18, color: "var(--ink-body)", lineHeight: 1.55 }}>
            We work end-to-end — from the first survey to the last walkthrough — so a project never falls between trades.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          {services.map((s, i) => (
            <div key={s.n} style={{
              display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 80,
              alignItems: "center",
              padding: "100px 0",
              borderBottom: i < services.length - 1 ? "1px solid var(--line)" : "0",
            }}>
              <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
                <div className="mono" style={{ fontSize: 12, color: "var(--forest)", letterSpacing: "0.14em" }}>{s.n} — {s.t.toUpperCase()}</div>
                <h2 className="serif" style={{ fontSize: 64, lineHeight: 1.05, margin: "20px 0 24px", fontWeight: 400, letterSpacing: "-0.015em" }}>{s.t}</h2>
                <p style={{ fontSize: 17, color: "var(--ink-body)", lineHeight: 1.55, maxWidth: 480 }}>{s.desc}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "28px 0 36px", display: "flex", flexDirection: "column", gap: 10 }}>
                  {s.bullets.map(b => (
                    <li key={b} style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 15, paddingTop: 10, borderTop: "1px solid var(--line)" }}>
                      <span style={{ color: "var(--moss)", fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>—</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <GLButton variant="secondary">Read about {s.t.toLowerCase()}</GLButton>
              </div>
              <GLPlaceholder label={s.t.toLowerCase() + " · sample work"} tone={s.tone} ratio="5 / 4" />
            </div>
          ))}
        </div>
      </section>

      <GLFooter />
    </div>
  );
};

window.GLServices = GLServices;
