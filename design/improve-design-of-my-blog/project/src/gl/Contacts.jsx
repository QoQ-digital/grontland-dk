/* Contacts */

const GLContacts = () => {
  return (
    <div style={{ background: "var(--bg)" }}>
      <GLHeader active="contacts" />

      <section style={{ padding: "80px 40px 60px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <GLEyebrow num="↘">Contacts</GLEyebrow>
          <h1 className="serif" style={{ fontSize: 100, lineHeight: 1.05, margin: "20px 0 0", fontWeight: 400, letterSpacing: "-0.025em", maxWidth: 1100, paddingBottom: "0.1em" }}>
            Reach the <em style={{ color: "var(--forest)" }}>workshop</em>.
          </h1>
        </div>
      </section>

      {/* Map + form */}
      <section style={{ padding: "0 40px 80px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 0, border: "1px solid var(--line)", borderRadius: 8, overflow: "hidden" }}>
          {/* Map */}
          <div style={{ position: "relative", minHeight: 620, background: "#1B2620" }}>
            <svg width="100%" height="100%" viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0 }}>
              <rect width="800" height="620" fill="#1B2620" />
              <g stroke="#2E3F33" strokeWidth="1.2" fill="none">
                {Array.from({length: 28}).map((_,i) => <line key={"h"+i} x1="0" y1={i*24+8} x2="800" y2={i*24+8} />)}
                {Array.from({length: 36}).map((_,i) => <line key={"v"+i} x1={i*24+10} y1="0" x2={i*24+10} y2="620" />)}
              </g>
              <g stroke="#3D5A47" strokeWidth="2.2" fill="none">
                <path d="M0 280 Q 240 240 420 300 T 800 320" />
                <path d="M180 0 Q 200 320 240 620" />
                <path d="M520 0 Q 560 280 600 620" />
              </g>
              <rect x="80" y="320" width="180" height="120" fill="#2A3F32" opacity="0.7" />
              <rect x="600" y="120" width="120" height="100" fill="#2A3F32" opacity="0.7" />
              <g transform="translate(420 300)">
                <circle r="36" fill="#6B8C6F" opacity="0.2"/>
                <circle r="20" fill="#6B8C6F" opacity="0.4"/>
                <circle r="8" fill="#FBF9F4"/>
              </g>
              <text x="448" y="296" fill="#FBF9F4" fontSize="13" fontFamily="'JetBrains Mono', monospace" letterSpacing="0.08em">GRØNT LAND DK</text>
              <text x="448" y="312" fill="#9FAFA4" fontSize="11" fontFamily="'JetBrains Mono', monospace">Falkoner Allé 58, Frederiksberg</text>
            </svg>
            <div style={{ position: "absolute", top: 20, left: 20, background: "rgba(27,38,32,0.85)", color: "#FBF9F4", padding: "16px 20px", borderRadius: 4, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              ● OPEN NOW · 14:32 CET
            </div>
          </div>

          {/* Form */}
          <div style={{ background: "var(--bg-elev)", padding: "48px 48px" }}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "var(--forest)" }}>↘ SEND A MESSAGE</div>
            <h2 className="serif" style={{ margin: "16px 0 28px", fontSize: 40, fontWeight: 400, lineHeight: 1.05 }}>How can we help?</h2>

            <form style={{ display: "flex", flexDirection: "column", gap: 14 }} onSubmit={(e) => e.preventDefault()}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <input style={inpC} placeholder="Name" />
                <input style={inpC} placeholder="Phone" />
              </div>
              <input style={inpC} placeholder="Email" />
              <select style={{ ...inpC, appearance: "auto" }}>
                <option>I'm a private client</option>
                <option>I'm a developer / business</option>
                <option>I'm an architect / studio</option>
                <option>Other</option>
              </select>
              <textarea rows={4} style={{ ...inpC, fontFamily: "inherit", resize: "vertical" }} placeholder="Tell us about the project…" />
              <label style={{ display: "flex", gap: 10, fontSize: 12, color: "var(--ink-body)" }}>
                <input type="checkbox" defaultChecked /> I agree to the privacy policy & GDPR.
              </label>
              <GLButton size="lg" style={{ alignSelf: "flex-start", marginTop: 6 }}>Send message</GLButton>
            </form>
          </div>
        </div>
      </section>

      {/* Direct lines */}
      <section style={{ padding: "60px 40px 120px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
          {[
            { l: "General", v: "+45 70 12 34 56", sub: "Mon–Fri  08:00–18:00", k: "tel:+4570123456" },
            { l: "Email", v: "hello@grontland.dk", sub: "We answer within 24 hours", k: "mailto:hello@grontland.dk" },
            { l: "Architects line", v: "+45 70 12 34 78", sub: "Direct to project leads", k: "tel:+4570123478" },
            { l: "Press", v: "press@grontland.dk", sub: "Media kit on request", k: "mailto:press@grontland.dk" },
          ].map(c => (
            <a key={c.l} href={c.k} style={{ display: "block", textDecoration: "none", color: "var(--ink)", borderTop: "1px solid var(--ink)", paddingTop: 18 }}>
              <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "var(--ink-mute)", textTransform: "uppercase" }}>{c.l}</div>
              <div className="serif" style={{ fontSize: 28, marginTop: 10, lineHeight: 1.2 }}>{c.v}</div>
              <div style={{ fontSize: 12, color: "var(--ink-mute)", marginTop: 8 }}>{c.sub}</div>
            </a>
          ))}
        </div>
      </section>

      <GLFooter />
    </div>
  );
};

const inpC = {
  width: "100%", padding: "13px 16px",
  border: "1px solid var(--line-2)", borderRadius: 4,
  background: "var(--bg-card)", fontFamily: "inherit", fontSize: 14,
  outline: 0, color: "var(--ink)",
};

window.GLContacts = GLContacts;
