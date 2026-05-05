// Shared UI primitives + atmospheric thumbnail generator

const { useState, useEffect, useRef, useMemo, useCallback } = React;

function Ico({ name, size = 16 }) {
  const s = { width: size, height: size, strokeWidth: 1.6, fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "arrow-right": return <svg viewBox="0 0 24 24" {...s}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case "arrow-up-right": return <svg viewBox="0 0 24 24" {...s}><path d="M7 17L17 7M9 7h8v8"/></svg>;
    case "moon": return <svg viewBox="0 0 24 24" {...s}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>;
    case "sun": return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>;
    case "search": return <svg viewBox="0 0 24 24" {...s}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>;
    case "x": return <svg viewBox="0 0 24 24" {...s}><path d="M6 6l12 12M6 18L18 6"/></svg>;
    case "rss": return <svg viewBox="0 0 24 24" {...s}><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1" fill="currentColor"/></svg>;
    case "shuffle": return <svg viewBox="0 0 24 24" {...s}><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>;
    case "sparkle": return <svg viewBox="0 0 24 24" {...s}><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>;
    case "check": return <svg viewBox="0 0 24 24" {...s}><path d="M5 12l5 5L20 7"/></svg>;
    default: return null;
  }
}

function Container({ children, size = "default", style }) {
  const maxW = size === "narrow" ? 760 : size === "wide" ? 1240 : 1080;
  return <div style={{ maxWidth: maxW, margin: "0 auto", padding: "0 32px", position: "relative", zIndex: 2, ...style }}>{children}</div>;
}

function Reveal({ children, delay = 0, as: Tag = "div", ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { setShown(true); io.disconnect(); }}),
      { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} style={{
    opacity: shown ? 1 : 0,
    transform: shown ? "translateY(0)" : "translateY(16px)",
    transition: `opacity .6s cubic-bezier(.2,.8,.2,1) ${delay}s, transform .6s cubic-bezier(.2,.8,.2,1) ${delay}s`,
  }} {...rest}>{children}</Tag>;
}

function Eyebrow({ children, num, center }) {
  return (
    <div className={`eb ${center ? "eb-c" : ""}`}>
      {num && <span className="mono eb-num">{num}</span>}
      <span className="eb-line"/>
      <span className="mono eb-lbl">{children}</span>
      <span className="eb-line"/>
      <style>{`
        .eb { display: flex; align-items: center; gap: 12px; color: var(--ink-mute);
          font-size: 11px; letter-spacing: .12em; text-transform: uppercase; margin-bottom: 32px; }
        .eb-c { justify-content: center; }
        .eb:not(.eb-c) > .eb-line:last-child { display: none; }
        .eb-num { color: var(--accent); font-weight: 500; }
        .eb-line { flex: 0 0 36px; height: 1px; background: var(--line); }
        .eb-c .eb-line { flex: 1; }
      `}</style>
    </div>
  );
}

// Atmospheric SVG thumbnail. Sepia/parchment, themed by topic.
const TOPIC_THEME = {
  "Distributed Systems":   { hue: 22,  mode: "cables"   },
  "Microservices Patterns":{ hue: 200, mode: "gears"    },
  "Databases & Storage":   { hue: 160, mode: "code"     },
  "Java & JVM":            { hue: 32,  mode: "code"     },
  "Engineering Craft":     { hue: 280, mode: "incident" },
};

function Thumb({ topic, size = "default", date }) {
  const t = TOPIC_THEME[topic] || TOPIC_THEME["Distributed Systems"];
  const seed = (topic + (date||"")).split("").reduce((a,c) => a + c.charCodeAt(0), 0);
  const r = (n) => ((seed * 9301 + n*49297) % 233280) / 233280;
  return (
    <div className={`thumb thumb-${t.mode}`} style={{ "--hue": t.hue }}>
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="thumb-svg">
        <defs>
          <linearGradient id={`tg-${seed}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"  stopColor={`hsl(${t.hue} 35% 18%)`}/>
            <stop offset="100%" stopColor={`hsl(${t.hue} 25% 8%)`}/>
          </linearGradient>
          <radialGradient id={`tr-${seed}`} cx={`${20+r(1)*60}%`} cy={`${20+r(2)*40}%`} r="60%">
            <stop offset="0%" stopColor={`hsl(${t.hue} 80% 55%)`} stopOpacity=".35"/>
            <stop offset="100%" stopColor="transparent"/>
          </radialGradient>
        </defs>
        <rect width="320" height="200" fill={`url(#tg-${seed})`}/>
        <rect width="320" height="200" fill={`url(#tr-${seed})`}/>
        {t.mode === "cables" && (
          <g stroke={`hsl(${t.hue} 80% 60%)`} strokeWidth="1" fill="none" opacity=".45">
            {Array.from({length: 14}).map((_,i) => {
              const y = 18 + i*13;
              const c = 100 + r(i+10)*120;
              return <path key={i} d={`M -10 ${y} Q ${c} ${y + (r(i+20)-.5)*36} 330 ${y + (r(i+30)-.5)*30}`}/>;
            })}
            {Array.from({length: 18}).map((_,i) => (
              <circle key={i} cx={r(i+50)*320} cy={r(i+60)*200} r="1.5" fill={`hsl(${t.hue} 90% 65%)`} stroke="none"/>
            ))}
          </g>
        )}
        {t.mode === "code" && (
          <g fontFamily="JetBrains Mono, monospace" fontSize="6" fill={`hsl(${t.hue} 70% 65%)`} opacity=".55">
            {Array.from({length: 22}).map((_,i) => {
              const w = 30 + r(i)*200;
              return <rect key={i} x={18 + r(i+1)*30} y={14 + i*8} width={w} height="2.5" rx="1" fill={`hsl(${t.hue} 60% ${40+r(i+2)*30}%)`} opacity={.3 + r(i+3)*.4}/>;
            })}
          </g>
        )}
        {t.mode === "gears" && (
          <g stroke={`hsl(${t.hue} 70% 60%)`} fill="none" opacity=".4">
            {[{x:80,y:100,r:50},{x:200,y:80,r:36},{x:260,y:150,r:28}].map((g,i) => (
              <g key={i}>
                <circle cx={g.x} cy={g.y} r={g.r}/>
                <circle cx={g.x} cy={g.y} r={g.r*0.55}/>
                {Array.from({length: 12}).map((_,k) => {
                  const a = (k/12)*Math.PI*2;
                  return <line key={k} x1={g.x+Math.cos(a)*g.r} y1={g.y+Math.sin(a)*g.r} x2={g.x+Math.cos(a)*(g.r+6)} y2={g.y+Math.sin(a)*(g.r+6)}/>;
                })}
              </g>
            ))}
          </g>
        )}
        {t.mode === "incident" && (
          <g>
            <g stroke={`hsl(${t.hue} 70% 55%)`} strokeWidth="1" fill="none" opacity=".5">
              <path d={`M 0 130 L 60 130 L 80 90 L 110 110 L 140 60 L 170 100 L 210 80 L 250 130 L 320 130`}/>
              <line x1="0" y1="160" x2="320" y2="160" strokeDasharray="2 4" opacity=".4"/>
            </g>
            <text x="20" y="34" fontFamily="JetBrains Mono" fontSize="8" fill={`hsl(${t.hue} 80% 65%)`}>03:14 · ALERT</text>
            <text x="20" y="46" fontFamily="JetBrains Mono" fontSize="6" fill="rgba(242,235,220,.45)">consumer_lag &gt; threshold</text>
          </g>
        )}
      </svg>
      <div className="thumb-grain"/>
      <style>{`
        .thumb { position: relative; width: 100%; height: 100%; overflow: hidden;
          background: hsl(var(--hue) 30% 12%); border-radius: 8px; }
        .thumb-svg { width: 100%; height: 100%; display: block; filter: sepia(.18) saturate(.85) brightness(.92); }
        .thumb-grain { position: absolute; inset: 0; pointer-events: none; opacity: .22; mix-blend-mode: overlay;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='120' height='120' filter='url(%23n)'/></svg>"); }
      `}</style>
    </div>
  );
}

// Photo placeholder — sepia toned, captioned, owner's photo slots
function Photo({ kind, caption, rotation = 0, ratio = "4/5", className = "" }) {
  // kind: bench | office | tennis | dubai | rooftop
  const kinds = {
    bench:   { hue: 28, sat: 18, light: 35, label: "Bench at dusk" },
    office:  { hue: 22, sat: 12, light: 50, label: "Office stairs" },
    tennis:  { hue: 50, sat: 30, light: 55, label: "Tennis court" },
    dubai:   { hue: 220, sat: 25, light: 28, label: "Dubai night" },
    rooftop: { hue: 0,  sat: 0,  light: 30, label: "Rooftop · B/W" },
  };
  const k = kinds[kind] || kinds.bench;
  return (
    <div className={`ph ${className}`} style={{ aspectRatio: ratio, transform: `rotate(${rotation}deg)`, "--ph-hue": k.hue, "--ph-sat": k.sat+"%", "--ph-l": k.light+"%" }}>
      <div className="ph-img">
        <span className="mono ph-tag">[ photo · {k.label.toLowerCase()} ]</span>
      </div>
      {caption && <div className="mono ph-cap">{caption}</div>}
      <style>{`
        .ph { position: relative; width: 100%; border-radius: 10px; overflow: hidden;
          background: var(--bg-card); border: 1px solid var(--line); box-shadow: var(--shadow-1);
          transition: transform .5s cubic-bezier(.2,.8,.2,1); }
        .ph-img { position: absolute; inset: 0; display: grid; place-items: center; color: var(--ink-mute);
          background:
            radial-gradient(ellipse 70% 60% at 35% 30%, hsl(var(--ph-hue) var(--ph-sat) calc(var(--ph-l) + 18%)), transparent 65%),
            radial-gradient(ellipse 60% 50% at 70% 80%, hsl(var(--ph-hue) var(--ph-sat) calc(var(--ph-l) - 12%)), transparent 70%),
            linear-gradient(160deg, hsl(var(--ph-hue) var(--ph-sat) calc(var(--ph-l) + 6%)), hsl(var(--ph-hue) var(--ph-sat) calc(var(--ph-l) - 16%)));
          filter: sepia(.12) saturate(.9) brightness(.95); }
        .ph-tag { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; opacity: .55; mix-blend-mode: overlay; color: #fff; }
        .ph-cap { position: absolute; left: 12px; bottom: 12px; padding: 6px 10px;
          background: color-mix(in srgb, var(--bg) 75%, transparent);
          backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
          border-radius: 4px; font-size: 10px; letter-spacing: .08em; color: var(--ink); border: 1px solid var(--line); }
      `}</style>
    </div>
  );
}

function Nav({ route, onNav, dark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const links = [{ id: "home", label: "Home" }, { id: "blog", label: "Writing" }, { id: "about", label: "About" }];
  return (
    <>
      <nav className={`nv ${scrolled ? "nv-s" : ""}`}>
        <div className="nv-in">
          <button className="nv-brand" onClick={() => onNav("home")}>
            <span className="nv-brand-dot"/>
            <span className="serif nv-brand-name">Yaroslav Kladko</span>
          </button>
          <ul className="nv-links">
            {links.map(l => (
              <li key={l.id}>
                <button
                  className={`nv-link ${route === l.id || (route === "post" && l.id === "blog") ? "active" : ""}`}
                  onClick={() => onNav(l.id)}
                >{l.label}</button>
              </li>
            ))}
          </ul>
          <div className="nv-act">
            <button className="nv-icon" onClick={onToggleTheme} aria-label="Toggle theme">
              <Ico name={dark ? "sun" : "moon"} size={16}/>
            </button>
            <a className="nv-mail" href={`mailto:${BIO.email}`}>{BIO.email}</a>
          </div>
        </div>
      </nav>
      <style>{`
        .nv { position: sticky; top: 0; z-index: 50; padding: 18px 0; transition: padding .25s, background .25s; }
        .nv-s { padding: 10px 0; background: color-mix(in srgb, var(--bg) 80%, transparent);
          backdrop-filter: blur(16px) saturate(140%); -webkit-backdrop-filter: blur(16px) saturate(140%);
          border-bottom: 1px solid var(--line); }
        .nv-in { max-width: 1240px; margin: 0 auto; padding: 0 32px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
        .nv-brand { display: flex; align-items: center; gap: 10px; background: 0; border: 0; cursor: pointer; color: var(--ink); padding: 4px 0; }
        .nv-brand-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--accent); }
        .nv-brand-name { font-size: 22px; letter-spacing: -.01em; }
        .nv-links { display: flex; list-style: none; padding: 0; margin: 0; gap: 4px; }
        .nv-link { background: 0; border: 0; padding: 8px 16px; font: inherit; font-size: 14px; font-weight: 500;
          color: var(--ink-body); cursor: pointer; border-radius: 999px; transition: color .2s, background .2s; }
        .nv-link:hover { color: var(--ink); }
        .nv-link.active { color: var(--ink); background: var(--bg-card); }
        .nv-act { display: flex; align-items: center; gap: 14px; }
        .nv-icon { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center;
          background: 0; border: 1px solid var(--line); color: var(--ink); cursor: pointer; transition: background .2s; }
        .nv-icon:hover { background: var(--bg-card); }
        .nv-mail { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-body);
          text-decoration: none; padding-bottom: 2px; border-bottom: 1px solid var(--line); transition: color .2s, border-color .2s; }
        .nv-mail:hover { color: var(--accent); border-color: var(--accent); }
        @media (max-width: 720px) {
          .nv-links { display: none; }
          .nv-mail { display: none; }
        }
      `}</style>
    </>
  );
}

function Footer({ onNav }) {
  return (
    <>
      <footer className="ft">
        <Container size="wide">
          <div className="ft-grid">
            <div className="ft-l">
              <div className="ft-mark serif">Yaroslav Kladko<span style={{color:"var(--accent)"}}>.</span></div>
              <p className="ft-blurb">Senior backend engineer working in CET. Distributed systems, microservices, and the slow craft of keeping a senior team senior.</p>
              <div className="ft-status">
                <span className="ft-dot"/>
                <span className="mono">Available for select work — 2026</span>
              </div>
            </div>
            <div className="ft-c">
              <h4 className="mono">Pages</h4>
              <button onClick={() => onNav("home")}>Home</button>
              <button onClick={() => onNav("about")}>About</button>
              <button onClick={() => onNav("blog")}>Writing</button>
            </div>
            <div className="ft-c">
              <h4 className="mono">Elsewhere</h4>
              <a href="#" onClick={(e)=>e.preventDefault()}>GitHub ↗</a>
              <a href="#" onClick={(e)=>e.preventDefault()}>LinkedIn ↗</a>
              <a href="#" onClick={(e)=>e.preventDefault()}>RSS feed ↗</a>
            </div>
            <div className="ft-c">
              <h4 className="mono">Drop a line</h4>
              <a className="ft-mail serif" href={`mailto:${BIO.email}`}>{BIO.email}</a>
              <p className="ft-note">Replies usually within 48h.</p>
            </div>
          </div>
          <div className="ft-bot">
            <span className="mono">© {new Date().getFullYear()} · Europe / CET / Remote</span>
            <span className="serif ft-bot-r"><em>Built with care, not frameworks I don't like.</em></span>
          </div>
        </Container>
      </footer>
      <style>{`
        .ft { margin-top: 120px; padding: 64px 0 32px; border-top: 1px solid var(--line); position: relative; z-index: 2; }
        .ft-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1.4fr; gap: 48px; padding-bottom: 56px; border-bottom: 1px solid var(--line); }
        .ft-mark { font-size: 22px; margin-bottom: 12px; }
        .ft-blurb { color: var(--ink-body); font-size: 14px; line-height: 1.55; margin: 0 0 18px; max-width: 32ch; }
        .ft-status { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; color: var(--ink-body);
          padding: 6px 12px; border-radius: 999px; background: var(--bg-card); border: 1px solid var(--line); }
        .ft-dot { width: 8px; height: 8px; border-radius: 50%; background: #6b8c5a; box-shadow: 0 0 0 3px color-mix(in srgb, #6b8c5a 25%, transparent); animation: pulse 2s ease-in-out infinite; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
        .ft-c { display: flex; flex-direction: column; gap: 8px; }
        .ft-c h4 { font-size: 11px; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: var(--ink-mute); margin: 0 0 12px; }
        .ft-c button, .ft-c a { background: 0; border: 0; padding: 0; font: inherit; font-size: 14px; color: var(--ink); text-decoration: none; cursor: pointer; text-align: left; width: fit-content; transition: color .2s; }
        .ft-c button:hover, .ft-c a:hover { color: var(--accent); }
        .ft-mail { font-size: 22px; line-height: 1.3; margin-bottom: 8px; word-break: break-all; }
        .ft-note { color: var(--ink-mute); font-size: 12px; margin: 0; }
        .ft-bot { display: flex; justify-content: space-between; padding-top: 24px; font-size: 12px; color: var(--ink-mute); }
        @media (max-width: 820px) {
          .ft-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
          .ft-bot { flex-direction: column; gap: 8px; }
        }
      `}</style>
    </>
  );
}

Object.assign(window, { Ico, Container, Reveal, Eyebrow, Thumb, Photo, Nav, Footer });
