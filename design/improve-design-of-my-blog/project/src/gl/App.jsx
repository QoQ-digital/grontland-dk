/* App: lay out all key screens on the design canvas */

const W = 1440;

const SectionLabel = ({ children }) => (
  <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "var(--ink-mute)", textTransform: "uppercase" }}>
    {children}
  </div>
);

function App() {
  return (
    <DesignCanvas>
      <DCSection id="foundation" title="Foundation" subtitle="Tokens, type, components, layout grid">
        <DCArtboard id="ds" label="00 — Design system" width={W} height={2200}>
          <GLDesignSystem />
        </DCArtboard>
      </DCSection>

      <DCSection id="home" title="Home" subtitle="Value proposition · services · before-after · quote form">
        <DCArtboard id="home" label="01 — Home" width={W} height={3600}>
          <GLHome />
        </DCArtboard>
      </DCSection>

      <DCSection id="services" title="Services" subtitle="Index + detail (Renovation as the model)">
        <DCArtboard id="services-index" label="02 — Services index" width={W} height={3000}>
          <GLServices />
        </DCArtboard>
        <DCArtboard id="service-detail" label="03 — Service detail" width={W} height={3200}>
          <GLServiceDetail />
        </DCArtboard>
      </DCSection>

      <DCSection id="cases" title="Cases" subtitle="Filterable index + project detail with before/after, brief, approach, result">
        <DCArtboard id="cases-index" label="04 — Cases index" width={W} height={2600}>
          <GLCases />
        </DCArtboard>
        <DCArtboard id="case-detail" label="05 — Case detail" width={W} height={3400}>
          <GLCaseDetail />
        </DCArtboard>
      </DCSection>

      <DCSection id="company" title="Company" subtitle="About Us · For Contractors · Contacts">
        <DCArtboard id="about" label="06 — About Us" width={W} height={2800}>
          <GLAbout />
        </DCArtboard>
        <DCArtboard id="contractors" label="07 — For Contractors" width={W} height={2800}>
          <GLContractors />
        </DCArtboard>
        <DCArtboard id="contacts" label="08 — Contacts" width={W} height={2200}>
          <GLContacts />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
