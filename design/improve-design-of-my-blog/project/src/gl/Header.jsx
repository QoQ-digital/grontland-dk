/* Header — Grønt Land DK */

const GLHeader = ({ active = "home", style = {} }) => {
  const links = [
    { id: "services", label: "Services" },
    { id: "cases", label: "Cases" },
    { id: "about", label: "About Us" },
    { id: "contractors", label: "For Contractors" },
    { id: "contacts", label: "Contacts" },
  ];
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 10,
      background: "rgba(244,241,234,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--line)",
      ...style,
    }}>
      <div style={{
        maxWidth: 1320, margin: "0 auto",
        padding: "16px 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: 32,
      }}>
        <a href="#" style={{ textDecoration: "none", color: "var(--ink)" }}>
          <GLLogo size={20} />
        </a>

        <nav style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {links.map(l => (
            <a key={l.id} href={"#" + l.id} style={{
              padding: "8px 14px",
              fontSize: 14, fontWeight: 450,
              color: active === l.id ? "var(--forest)" : "var(--ink-body)",
              textDecoration: "none",
              position: "relative",
            }}>
              {l.label}
              {active === l.id && (
                <span style={{
                  position: "absolute", bottom: -2, left: 14, right: 14,
                  height: 1, background: "var(--forest)",
                }} />
              )}
            </a>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div className="mono" style={{
            display: "inline-flex", alignItems: "center", gap: 4,
            fontSize: 11, color: "var(--ink-mute)",
            border: "1px solid var(--line-2)", borderRadius: 999, padding: "4px 10px",
          }}>
            <span style={{ color: "var(--forest)", fontWeight: 600 }}>EN</span>
            <span style={{ opacity: 0.4 }}>/</span>
            <span>DA</span>
          </div>
          <GLButton href="#quote" size="sm">Get a quote</GLButton>
        </div>
      </div>
    </header>
  );
};

window.GLHeader = GLHeader;
