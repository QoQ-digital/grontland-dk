/* About Us */

const GLAbout = () => {
  return (
    <div style={{ background: "var(--bg)" }}>
      <GLHeader active="about" />

      <section style={{ padding: "80px 40px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <GLEyebrow num="↘">About Us</GLEyebrow>
          <h1 className="serif" style={{ fontSize: 100, lineHeight: 1.05, margin: "20px 0 0", fontWeight: 400, letterSpacing: "-0.025em", maxWidth: 1100, paddingBottom: "0.1em" }}>
            Eleven years of <em style={{ color: "var(--forest)" }}>quiet</em> Danish craft.
          </h1>
          <p style={{ marginTop: 36, fontSize: 19, color: "var(--ink-body)", lineHeight: 1.55, maxWidth: 640 }}>
            Founded in 2014 in Copenhagen by a carpenter and a landscape architect who got tired of seeing trades blame each other on site. Today, we're a 28-person studio with our own joinery and an in-house garden team.
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <GLPlaceholder label="studio portrait · workshop floor" tone="leaf" height={520} />
        </div>
      </section>

      {/* Values */}
      <section style={{ background: "var(--bg-elev)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", padding: "100px 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <GLEyebrow num="01">How we work</GLEyebrow>
          <GLDisplay size={56} style={{ marginTop: 16, maxWidth: 720 }}>Three values<br/>we don't <em>negotiate</em>.</GLDisplay>

          <div style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 56 }}>
            {[
              { n: "—", t: "Patience over speed", d: "We schedule for the difficult days, not the easy ones. A finished home is the only delivery that counts." },
              { n: "—", t: "Materials with provenance", d: "Wood we can trace, stone from named quarries, paints with disclosed ingredients. We publish the full list before the contract." },
              { n: "—", t: "One number to call", d: "A single foreman owns each project end-to-end. They are on site daily and on the phone after hours." },
            ].map(p => (
              <div key={p.t} style={{ borderTop: "1px solid var(--ink)", paddingTop: 24 }}>
                <div className="mono" style={{ fontSize: 11, color: "var(--moss)", letterSpacing: "0.14em" }}>{p.n}</div>
                <h3 className="serif" style={{ margin: "10px 0 14px", fontSize: 32, fontWeight: 400 }}>{p.t}</h3>
                <p style={{ margin: 0, fontSize: 15, color: "var(--ink-body)", lineHeight: 1.6 }}>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <GLEyebrow num="02">The team</GLEyebrow>
              <GLDisplay size={56} style={{ marginTop: 16 }}>28 hands, on first <em>names</em>.</GLDisplay>
            </div>
            <span className="mono" style={{ fontSize: 12, color: "var(--ink-mute)" }}>SHOWING 6 OF 28</span>
          </div>

          <div style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
            {[
              { n: "Mikkel Holm", r: "Founder · Master Carpenter", y: "Since 2014" },
              { n: "Sofie Lind", r: "Founder · Landscape Architect", y: "Since 2014" },
              { n: "Anders Kjær", r: "Project Lead · Renovation", y: "Since 2017" },
              { n: "Freja Bach", r: "Project Lead · Construction", y: "Since 2019" },
              { n: "Johannes Vest", r: "Foreman · Joinery", y: "Since 2018" },
              { n: "Ida Skov", r: "Studio Manager", y: "Since 2021" },
            ].map(p => (
              <div key={p.n}>
                <GLPlaceholder label="portrait" tone={["leaf","sand"][Math.floor(Math.random()*2)]} ratio="4 / 5" />
                <h4 className="serif" style={{ margin: "20px 0 4px", fontSize: 24, fontWeight: 400 }}>{p.n}</h4>
                <div style={{ fontSize: 13, color: "var(--ink-body)" }}>{p.r}</div>
                <div className="mono" style={{ marginTop: 4, fontSize: 11, color: "var(--ink-mute)", letterSpacing: "0.08em" }}>{p.y}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications strip */}
      <section style={{ background: "var(--bg-deep)", color: "#D4DAD3", padding: "60px 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 32 }}>
          <div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "#7E9382" }}>↘ CERTIFICATIONS</div>
            <h3 className="serif" style={{ margin: "8px 0 0", fontSize: 28, color: "#FBF9F4", fontWeight: 400 }}>Audited, insured, AB18 compliant.</h3>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["Byggeriets Garanti","Dansk Byggeri","AB18 Std.","Tømrermester","ISO 14001","Svanemærket"].map(c => (
              <div key={c} style={{ padding: "10px 16px", border: "1px solid #2E3F33", borderRadius: 4, fontSize: 12, color: "#D4DAD3", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.06em" }}>{c}</div>
            ))}
          </div>
        </div>
      </section>

      <GLFooter />
    </div>
  );
};

window.GLAbout = GLAbout;
