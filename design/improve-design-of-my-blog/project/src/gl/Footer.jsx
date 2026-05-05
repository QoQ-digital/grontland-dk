/* Footer — Grønt Land DK */

const GLFooter = () => {
  return (
    <footer style={{
      background: "var(--bg-deep)",
      color: "#D4DAD3",
      position: "relative",
    }}>
      {/* Map block */}
      <div style={{ borderBottom: "1px solid #2A3A30" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 40px", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 0 }}>
          <div style={{ padding: "60px 40px 60px 0", borderRight: "1px solid #2A3A30" }}>
            <GLEyebrow num="→" style={{ color: "#7E9382" }}>Visit our workshop</GLEyebrow>
            <h3 className="serif" style={{ margin: "16px 0 24px", fontSize: 40, lineHeight: 1.1, color: "#FBF9F4", fontWeight: 400 }}>
              Frederiksberg, Copenhagen<br/>Denmark
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, fontSize: 14 }}>
              <div>
                <div style={{ color: "#7E9382", fontSize: 12, marginBottom: 6 }}>Address</div>
                <div>Falkoner Allé 58<br/>2000 Frederiksberg</div>
              </div>
              <div>
                <div style={{ color: "#7E9382", fontSize: 12, marginBottom: 6 }}>Hours</div>
                <div>Mon–Fri  08:00–18:00<br/>Sat  10:00–14:00</div>
              </div>
              <div>
                <div style={{ color: "#7E9382", fontSize: 12, marginBottom: 6 }}>Phone</div>
                <a href="tel:+4570123456" style={{ color: "#FBF9F4", textDecoration: "none" }}>+45 70 12 34 56</a>
              </div>
              <div>
                <div style={{ color: "#7E9382", fontSize: 12, marginBottom: 6 }}>Email</div>
                <a href="mailto:hello@grontland.dk" style={{ color: "#FBF9F4", textDecoration: "none" }}>hello@grontland.dk</a>
              </div>
            </div>
          </div>
          <div style={{ position: "relative", minHeight: 360, overflow: "hidden" }}>
            {/* Stylized map */}
            <svg width="100%" height="100%" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0 }}>
              <rect width="600" height="400" fill="#1B2620" />
              {/* streets */}
              <g stroke="#2E3F33" strokeWidth="1.2" fill="none">
                {Array.from({length: 18}).map((_,i) => <line key={"h"+i} x1="0" y1={i*24+8} x2="600" y2={i*24+8} />)}
                {Array.from({length: 26}).map((_,i) => <line key={"v"+i} x1={i*24+10} y1="0" x2={i*24+10} y2="400" />)}
              </g>
              <g stroke="#3D5A47" strokeWidth="2" fill="none">
                <path d="M0 180 Q 200 160 300 200 T 600 220" />
                <path d="M120 0 Q 140 200 180 400" />
                <path d="M380 0 Q 420 180 460 400" />
              </g>
              {/* Park */}
              <rect x="60" y="220" width="120" height="100" fill="#2A3F32" opacity="0.7" />
              <rect x="430" y="60" width="100" height="80" fill="#2A3F32" opacity="0.7" />
              {/* Pin */}
              <g transform="translate(300 200)">
                <circle r="22" fill="#6B8C6F" opacity="0.25"/>
                <circle r="12" fill="#6B8C6F" opacity="0.4"/>
                <circle r="5" fill="#FBF9F4"/>
              </g>
              <text x="316" y="196" fill="#FBF9F4" fontSize="11" fontFamily="'JetBrains Mono', monospace" letterSpacing="0.08em">GRØNT LAND DK</text>
              <text x="316" y="210" fill="#7E9382" fontSize="10" fontFamily="'JetBrains Mono', monospace">55.6814° N · 12.5364° E</text>
            </svg>
            <div style={{ position: "absolute", top: 16, right: 16, display: "flex", gap: 8 }}>
              <button style={{ background: "rgba(27,38,32,0.7)", border: "1px solid #3D5A47", color: "#FBF9F4", width: 28, height: 28, borderRadius: 4, fontSize: 14, cursor: "pointer" }}>+</button>
              <button style={{ background: "rgba(27,38,32,0.7)", border: "1px solid #3D5A47", color: "#FBF9F4", width: 28, height: 28, borderRadius: 4, fontSize: 14, cursor: "pointer" }}>−</button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "60px 40px 40px", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 60 }}>
        <div>
          <div style={{ color: "#FBF9F4" }}>
            <GLLogo size={20} color="#FBF9F4" />
          </div>
          <p style={{ color: "#9FAFA4", fontSize: 14, lineHeight: 1.6, marginTop: 16, maxWidth: 320 }}>
            Renovation, construction and landscape craft, rooted in Scandinavian patience. Founded 2014 in Copenhagen.
          </p>
          <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
            {["Instagram","LinkedIn","Houzz"].map(s => (
              <a key={s} href="#" style={{
                fontSize: 12, padding: "6px 12px",
                border: "1px solid #2E3F33", borderRadius: 999, color: "#9FAFA4", textDecoration: "none",
              }}>{s}</a>
            ))}
          </div>
        </div>
        <div>
          <div style={{ color: "#7E9382", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 18, fontFamily: "'JetBrains Mono', monospace" }}>Services</div>
          {["Renovation","Construction","Landscaping","Terraces / Outdoor"].map(s => (
            <a key={s} href="#" style={{ display: "block", color: "#D4DAD3", textDecoration: "none", padding: "6px 0", fontSize: 14 }}>{s}</a>
          ))}
        </div>
        <div>
          <div style={{ color: "#7E9382", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 18, fontFamily: "'JetBrains Mono', monospace" }}>Company</div>
          {["About Us","Cases","For Contractors","Careers","Press"].map(s => (
            <a key={s} href="#" style={{ display: "block", color: "#D4DAD3", textDecoration: "none", padding: "6px 0", fontSize: 14 }}>{s}</a>
          ))}
        </div>
        <div>
          <div style={{ color: "#7E9382", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 18, fontFamily: "'JetBrains Mono', monospace" }}>Newsletter</div>
          <p style={{ color: "#9FAFA4", fontSize: 13, lineHeight: 1.55, margin: "0 0 14px" }}>
            Quarterly notes on craft and finished projects. No spam.
          </p>
          <div style={{ display: "flex", border: "1px solid #2E3F33", borderRadius: 999, overflow: "hidden", background: "#23302A" }}>
            <input placeholder="your@email.dk" style={{ flex: 1, background: "transparent", border: 0, outline: 0, color: "#FBF9F4", padding: "10px 16px", fontSize: 13, fontFamily: "inherit" }} />
            <button style={{ background: "#6B8C6F", color: "#FBF9F4", border: 0, padding: "0 18px", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>→</button>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid #2A3A30" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "20px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: "#7E9382", fontFamily: "'JetBrains Mono', monospace" }}>
          <div>© 2026 Grønt Land DK · CVR 12345678</div>
          <div style={{ display: "flex", gap: 24 }}>
            <a href="#" style={{ color: "#7E9382", textDecoration: "none" }}>Privacy</a>
            <a href="#" style={{ color: "#7E9382", textDecoration: "none" }}>Cookies</a>
            <a href="#" style={{ color: "#7E9382", textDecoration: "none" }}>GDPR</a>
            <a href="#" style={{ color: "#7E9382", textDecoration: "none" }}>Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

window.GLFooter = GLFooter;
