// Blog archive — filters, year dividers, pinned, thumbnails

function Blog({ onOpenPost }) {
  const [filter, setFilter] = useState("ALL");
  const [query, setQuery] = useState("");
  const [readSet, setReadSet] = useState(new Set());

  // Filters from brief
  const FILTERS = ["ALL", "BASICS", "CORE PATTERNS", "HIGHLOAD", "REAL DOMAINS", "JAVA", "KAFKA"];

  const matchesFilter = useCallback((p) => {
    if (filter === "ALL") return true;
    const toks = [p.topic, ...(p.tags||[])].map(s => s.toUpperCase());
    if (filter === "BASICS")        return toks.some(t => /JAVA|RECORDS|DISTRIBUTED|META/.test(t));
    if (filter === "CORE PATTERNS") return p.topic === "Microservices Patterns";
    if (filter === "HIGHLOAD")      return toks.some(t => /KAFKA|TUNING|PERF|TRACING|RELIABILITY/.test(t));
    if (filter === "REAL DOMAINS")  return p.topic === "War Stories" || p.realProduction;
    if (filter === "JAVA")          return toks.some(t => /JAVA|JVM|KOTLIN|RECORDS|CONCURRENCY/.test(t));
    if (filter === "KAFKA")         return toks.some(t => /KAFKA/.test(t));
    return true;
  }, [filter]);

  const all = useMemo(() => {
    let list = [...PINNED, ...ARCHIVE].filter(p => matchesFilter(p));
    if (query) list = list.filter(p => (p.title + p.excerpt + p.tags.join(" ")).toLowerCase().includes(query.toLowerCase()));
    return list;
  }, [filter, query, matchesFilter]);

  // Group by year (pinned first, then chronological)
  const grouped = useMemo(() => {
    const pinned = all.filter(p => p.realProduction);
    const rest = all.filter(p => !p.realProduction).sort((a,b) => b.date.localeCompare(a.date));
    const byYear = {};
    rest.forEach(p => {
      const y = new Date(p.date).getFullYear();
      (byYear[y] = byYear[y] || []).push(p);
    });
    const years = Object.keys(byYear).sort((a,b) => b - a);
    return { pinned, years, byYear };
  }, [all]);

  const pickRandom = () => {
    const list = [...PINNED, ...ARCHIVE];
    const r = list[Math.floor(Math.random() * list.length)];
    onOpenPost(r.slug);
  };

  const total = PINNED.length + ARCHIVE.length;

  return (
    <div className="fade-up">
      <section className="bl-hero">
        <Container size="wide">
          <div className="bl-hero-row">
            <div>
              <Eyebrow num="ARCHIVE">all the writing</Eyebrow>
              <h1 className="serif bl-h1">All <em className="bl-em">Articles.</em></h1>
            </div>
            <div className="bl-hero-r">
              <button className="bl-rand btn-ghost" onClick={pickRandom}>
                <Ico name="shuffle" size={13}/> Random
              </button>
              <span className="mono bl-count">{BIO.totalEssays} articles · since {BIO.since}</span>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container size="wide">
          <div className="bl-controls">
            <div className="bl-filters">
              {FILTERS.map(f => (
                <button key={f} className={`bl-filter ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
            <div className="bl-search">
              <Ico name="search" size={15}/>
              <input placeholder="Search articles…" value={query} onChange={(e) => setQuery(e.target.value)}/>
              {query && <button className="bl-clear" onClick={() => setQuery("")}><Ico name="x" size={13}/></button>}
            </div>
          </div>

          {/* PINNED first */}
          {grouped.pinned.length > 0 && (
            <>
              <div className="bl-year">
                <span className="serif bl-year-n" style={{color:"var(--accent)"}}>Pinned</span>
                <span className="mono bl-year-c">{grouped.pinned.length} hand-written, from real production</span>
              </div>
              <div className="bl-list">
                {grouped.pinned.map((p, i) => (
                  <Reveal key={p.slug} delay={i * .03}>
                    <BlogRow p={p} pinned onOpen={onOpenPost} read={readSet.has(p.slug)} markRead={() => setReadSet(s => new Set(s).add(p.slug))}/>
                  </Reveal>
                ))}
              </div>
            </>
          )}

          {/* Years */}
          {grouped.years.map(y => (
            <React.Fragment key={y}>
              <div className="bl-year">
                <span className="serif bl-year-n">{y}</span>
                <span className="mono bl-year-c">{grouped.byYear[y].length} {grouped.byYear[y].length === 1 ? "essay" : "essays"} this year</span>
              </div>
              <div className="bl-list">
                {grouped.byYear[y].map((p, i) => (
                  <Reveal key={p.slug} delay={i * .03}>
                    <BlogRow p={p} onOpen={onOpenPost} read={readSet.has(p.slug)} markRead={() => setReadSet(s => new Set(s).add(p.slug))}/>
                  </Reveal>
                ))}
              </div>
            </React.Fragment>
          ))}

          {all.length === 0 && (
            <div className="bl-empty serif"><em>Nothing matches. Try a different filter.</em></div>
          )}

          <nav className="bl-pag mono">
            <button className="bl-pag-btn">← Prev</button>
            <div className="bl-pag-nums">
              {[1,2,3,4,5].map(n => <button key={n} className={`bl-pag-n ${n===1?"active":""}`}>{n}</button>)}
            </div>
            <button className="bl-pag-btn">Next →</button>
          </nav>
        </Container>
      </section>

      <style>{`
        .bl-hero { padding: 32px 0 32px; }
        .bl-hero-row { display: flex; align-items: end; justify-content: space-between; gap: 24px; flex-wrap: wrap; }
        .bl-h1 { font-size: clamp(64px, 10vw, 140px); font-weight: 400; letter-spacing: -.04em; line-height: .95; margin: 0; }
        .bl-em { font-style: italic; color: var(--accent); font-weight: 300; }
        .bl-hero-r { display: flex; align-items: center; gap: 14px; padding-bottom: 12px; }
        .bl-rand { display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; border-radius: 999px;
          background: 0; border: 1px solid var(--line); font: inherit; font-size: 12px; color: var(--ink); cursor: pointer;
          transition: all .2s; }
        .bl-rand:hover { border-color: var(--accent); color: var(--accent); }
        .bl-count { font-size: 12px; color: var(--ink-mute); }

        .bl-controls { display: flex; justify-content: space-between; gap: 24px; margin: 32px 0 48px;
          padding: 16px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); align-items: center; flex-wrap: wrap; }
        .bl-filters { display: flex; flex-wrap: wrap; gap: 6px; }
        .bl-filter { padding: 8px 16px; border: 1px solid var(--line); border-radius: 999px; background: 0;
          font: 'JetBrains Mono', monospace; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .08em;
          color: var(--ink-body); cursor: pointer; transition: all .2s; }
        .bl-filter:hover { color: var(--ink); border-color: var(--ink-mute); }
        .bl-filter.active { background: var(--accent); color: #FBF4E2; border-color: var(--accent); }
        .bl-search { display: flex; align-items: center; gap: 10px; padding: 9px 14px; min-width: 260px;
          background: var(--bg-card); border: 1px solid var(--line); border-radius: 999px; color: var(--ink-mute); }
        .bl-search input { flex: 1; border: 0; background: 0; font: inherit; font-size: 13px; color: var(--ink); outline: none; min-width: 0; }
        .bl-clear { background: 0; border: 0; cursor: pointer; color: var(--ink-mute); padding: 2px; display: grid; place-items: center; }

        .bl-year { display: flex; align-items: baseline; justify-content: space-between; gap: 16px;
          padding: 36px 0 16px; border-top: 1px dashed var(--line); margin-top: 24px; }
        .bl-year-n { font-size: clamp(72px, 10vw, 120px); font-weight: 400; line-height: 1; letter-spacing: -.04em; color: var(--ink); }
        .bl-year-c { font-size: 12px; color: var(--ink-mute); letter-spacing: .03em; }

        .bl-list { display: flex; flex-direction: column; }
        .bl-empty { padding: 80px 0; text-align: center; color: var(--ink-body); font-size: 24px; }

        .bl-pag { display: flex; justify-content: space-between; align-items: center; padding: 64px 0 0; gap: 16px; flex-wrap: wrap; }
        .bl-pag-btn { background: 0; border: 1px solid var(--line); border-radius: 999px; padding: 8px 16px;
          font: inherit; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink); cursor: pointer; transition: all .2s; }
        .bl-pag-btn:hover { border-color: var(--accent); color: var(--accent); }
        .bl-pag-nums { display: flex; gap: 4px; }
        .bl-pag-n { width: 36px; height: 36px; border-radius: 50%; background: 0; border: 1px solid var(--line);
          font: inherit; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-body); cursor: pointer; transition: all .2s; }
        .bl-pag-n:hover { color: var(--ink); }
        .bl-pag-n.active { background: var(--ink); color: var(--bg); border-color: var(--ink); }

        @media (max-width: 720px) {
          .bl-controls { flex-direction: column; align-items: stretch; }
          .bl-search { min-width: 0; }
          .bl-year { flex-direction: column; align-items: flex-start; gap: 8px; }
        }
      `}</style>
    </div>
  );
}

function BlogRow({ p, pinned, onOpen, read, markRead }) {
  return (
    <article className={`blr ${pinned ? "blr-pin" : ""} ${read ? "blr-r" : ""}`} onClick={() => { markRead(); onOpen(p.slug); }}>
      <div className="blr-thumb"><Thumb topic={p.topic} date={p.date}/></div>
      <div className="blr-body">
        <div className="blr-meta">
          <span className="mono blr-cat">{p.topic.toUpperCase()}</span>
          <span className="mono blr-dot">·</span>
          <span className="mono blr-date">{new Date(p.date).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}).toUpperCase()}</span>
          <span className="mono blr-dot">·</span>
          <span className="mono blr-time">{p.readMins} MIN READ</span>
          {pinned && <span className="mono blr-pin-badge">PINNED</span>}
        </div>
        <h3 className="serif blr-title">{p.title}</h3>
        <p className="blr-ex">{p.excerpt}</p>
      </div>
      <div className="blr-right">
        {read && <span className="mono blr-read"><Ico name="check" size={11}/> READ</span>}
        <div className="blr-tags">
          {p.tags.map(t => <span key={t} className="mono blr-tag">{t}</span>)}
        </div>
      </div>
      <style>{`
        .blr { display: grid; grid-template-columns: 220px 1fr 130px; gap: 24px; padding: 22px;
          background: var(--bg-card); border: 1px solid var(--line); border-radius: var(--radius);
          margin-bottom: 14px; cursor: pointer; align-items: start;
          transition: transform .25s, border-color .25s, box-shadow .25s; }
        .blr:hover { transform: translateY(-2px); border-color: var(--accent); box-shadow: var(--shadow-2); }
        .blr-pin { border-color: color-mix(in srgb, var(--accent) 45%, var(--line)); box-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) 12%, transparent); }
        .blr-r .blr-title { opacity: .7; }
        .blr-thumb { width: 220px; aspect-ratio: 220/140; background: var(--bg-deep); border-radius: 8px; overflow: hidden; }
        .blr-body { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
        .blr-meta { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 10px; }
        .blr-cat { color: var(--accent); letter-spacing: .12em; font-weight: 500; }
        .blr-dot, .blr-date, .blr-time { color: var(--ink-mute); letter-spacing: .03em; }
        .blr-pin-badge { margin-left: 6px; padding: 2px 8px; border-radius: 4px; background: var(--accent); color: #FBF4E2; letter-spacing: .12em; font-weight: 500; }
        .blr-title { font-size: clamp(22px, 2.4vw, 26px); font-weight: 400; line-height: 1.2; letter-spacing: -.015em; margin: 0; transition: color .2s; text-wrap: balance; }
        .blr:hover .blr-title { color: var(--accent); }
        .blr-ex { font-size: 14px; line-height: 1.55; color: var(--ink-body); margin: 0; }
        .blr-right { display: flex; flex-direction: column; align-items: flex-end; gap: 12px; }
        .blr-read { font-size: 10px; letter-spacing: .12em; color: #6b8c5a; display: inline-flex; align-items: center; gap: 4px; }
        .blr-tags { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
        .blr-tag { font-size: 9.5px; padding: 3px 8px; border-radius: 4px; background: var(--bg); color: var(--ink-body); border: 1px solid var(--line); letter-spacing: .05em; }

        @media (max-width: 820px) {
          .blr { grid-template-columns: 1fr; gap: 14px; }
          .blr-thumb { width: 100%; aspect-ratio: 16/10; }
          .blr-right { flex-direction: row-reverse; align-items: center; justify-content: space-between; }
          .blr-tags { flex-direction: row; }
        }
      `}</style>
    </article>
  );
}

window.Blog = Blog;
