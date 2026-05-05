/* For Contractors */

const GLContractors = () => {
  return (
    <div style={{ background: "var(--bg)" }}>
      <GLHeader active="contractors" />

      <section style={{ padding: "80px 40px 60px", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 80, alignItems: "end" }}>
          <div>
            <GLEyebrow num="↘">For contractors & architects</GLEyebrow>
            <h1 className="serif" style={{ fontSize: 88, lineHeight: 1.05, margin: "20px 0 0", fontWeight: 400, letterSpacing: "-0.025em", paddingBottom: "0.1em" }}>
              We're the <em style={{ color: "var(--forest)" }}>execution</em> partner you put on the cover.
            </h1>
            <p style={{ marginTop: 32, fontSize: 18, color: "var(--ink-body)", lineHeight: 1.55, maxWidth: 560 }}>
              For studios and developers who need a builder that respects the drawings — and protects the relationship with the client.
            </p>
          </div>
          <GLPlaceholder label="contractor portrait · site meeting" tone="forest" ratio="4 / 5" />
        </div>
      </section>

      {/* Cooperation model */}
      <section style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <GLEyebrow num="01">Cooperation model</GLEyebrow>
          <GLDisplay size={56} style={{ marginTop: 16, maxWidth: 720 }}>Three ways<br/>we <em>collaborate</em>.</GLDisplay>

          <div style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, borderTop: "1px solid var(--ink)" }}>
            {[
              { n: "A", t: "Design-and-build", d: "You hand us drawings, we deliver the finished home. Clear scope, single quote, fixed handover date." },
              { n: "B", t: "Site lead only", d: "We manage your site, trades and schedule. Your studio remains the lead designer; we publish weekly reports." },
              { n: "C", t: "White-label", d: "We work under your name. Your client never knows we exist; you sign off and bill them directly." },
            ].map((m, i) => (
              <div key={m.n} style={{ padding: "32px 28px 36px", borderRight: i < 2 ? "1px solid var(--line)" : 0 }}>
                <div className="serif" style={{ fontSize: 56, color: "var(--forest)", lineHeight: 1 }}>{m.n}</div>
                <h3 className="serif" style={{ margin: "20px 0 12px", fontSize: 28, fontWeight: 400 }}>{m.t}</h3>
                <p style={{ margin: 0, fontSize: 15, color: "var(--ink-body)", lineHeight: 1.55 }}>{m.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected partner cases — before/after style */}
      <section style={{ background: "var(--bg-elev)", borderTop: "1px solid var(--line)", padding: "100px 40px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <GLEyebrow num="02">Recent partner work</GLEyebrow>
              <GLDisplay size={48} style={{ marginTop: 16 }}>Built behind <em>their</em> covers.</GLDisplay>
            </div>
            <span className="mono" style={{ fontSize: 12, color: "var(--ink-mute)" }}>2024 – 2025</span>
          </div>

          <div style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { studio: "Studio Vej", t: "Townhouse · Østerbro", note: "Design-and-build" },
              { studio: "Holm & Berg arkitekter", t: "Office HQ · Vesterbro", note: "Site lead only" },
              { studio: "Nord Bygg ApS", t: "Detached new build · Holte", note: "White-label" },
            ].map((c, i) => (
              <div key={c.t}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
                  <GLPlaceholder label="before" tone={i % 2 ? "sand" : "leaf"} height={260} />
                  <GLPlaceholder label="after" tone={i % 2 ? "leaf" : "sand"} height={260} />
                </div>
                <div className="mono" style={{ marginTop: 16, fontSize: 11, letterSpacing: "0.12em", color: "var(--moss)" }}>{c.note.toUpperCase()}</div>
                <h4 className="serif" style={{ margin: "8px 0 4px", fontSize: 24, fontWeight: 400 }}>{c.t}</h4>
                <div style={{ fontSize: 13, color: "var(--ink-body)" }}>For {c.studio}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section style={{ background: "var(--forest)", color: "#FBF9F4", padding: "100px 40px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "#9FAFA4" }}>↘ START A COLLABORATION</div>
            <GLDisplay size={56} style={{ marginTop: 16, color: "#FBF9F4" }}>Send the drawings.<br/>We'll <em>read them</em>.</GLDisplay>
            <p style={{ marginTop: 20, fontSize: 16, color: "#C4CDC7", lineHeight: 1.55, maxWidth: 380 }}>
              We respond within 48 hours with a feasibility note and a budget range, NDA on request.
            </p>
          </div>
          <form style={{ display: "flex", flexDirection: "column", gap: 14 }} onSubmit={(e) => e.preventDefault()}>
            <input style={inpDark} placeholder="Studio / company" />
            <input style={inpDark} placeholder="Contact name" />
            <input style={inpDark} placeholder="Email" />
            <textarea rows={3} style={{ ...inpDark, fontFamily: "inherit", resize: "vertical" }} placeholder="Project type, location, timeline…" />
            <input style={{ ...inpDark, padding: "10px 16px", fontSize: 13, color: "#C4CDC7" }} type="file" />
            <GLButton size="lg" style={{ alignSelf: "flex-start", background: "#FBF9F4", color: "var(--forest)", border: "1px solid #FBF9F4", marginTop: 6 }}>Send drawings</GLButton>
          </form>
        </div>
      </section>

      <GLFooter />
    </div>
  );
};

const inpDark = {
  width: "100%", padding: "14px 16px",
  border: "1px solid #3D5A47", borderRadius: 4,
  background: "#23302A", fontFamily: "inherit", fontSize: 14,
  outline: 0, color: "#FBF9F4",
};

window.GLContractors = GLContractors;
