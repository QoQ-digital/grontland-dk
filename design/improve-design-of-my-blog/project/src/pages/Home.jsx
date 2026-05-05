// Home — full brief: pinned real-production block, since-2021 cues, CET clock

function Home({ onNav, onOpenPost }) {
  const [tick, setTick] = useState(0);
  useEffect(() => { const t = setInterval(() => setTick(v => v+1), 30000); return () => clearInterval(t); }, []);
  // CET = Europe/Berlin (handles DST as CEST automatically; abbreviation in pill)
  const cetTime = useMemo(() => new Intl.DateTimeFormat("en-GB", { hour:"2-digit", minute:"2-digit", hour12: false, timeZone:"Europe/Berlin" }).format(new Date()), [tick]);

  const heroEssay = PINNED[0];
  const sat = PINNED.slice(1, 3);

  const byTopic = useMemo(() => {
    const m = {};
    ARCHIVE.forEach(p => { (m[p.topic] = m[p.topic] || []).push(p); });
    return m;
  }, []);

  return (
    <div className="fade-up">
      {/* HERO */}
      <section className="h-hero">
        <Container size="wide">
          <div className="h-hero-grid">
            <div className="h-hero-l">
              <div className="h-hero-meta">
                <span className="h-pill"><span className="h-pill-dot"/><span className="mono">{BIO.status}</span></span>
                <span className="mono h-time">CET · {cetTime}</span>
              </div>
              <h1 className="serif h-h1">
                I build <em className="h-em">durable</em><br/>
                distributed systems<br/>
                that must <span className="h-acc">last.</span>
              </h1>
              <p className="h-sub">{BIO.blurb}</p>
              <div className="h-hero-cta">
                <button className="btn" onClick={() => onNav("blog")}>Read the writing <Ico name="arrow-right" size={14}/></button>
                <button className="btn btn-ghost" onClick={() => onNav("about")}>Start a conversation</button>
              </div>
              <div className="h-stats">
                <div className="h-stat">
                  <div className="serif h-stat-v">{BIO.years}<span className="h-stat-u"> yrs</span></div>
                  <div className="h-stat-l">in backend</div>
                </div>
                <div className="h-stat-sep"/>
                <div className="h-stat">
                  <div className="serif h-stat-v">30+</div>
                  <div className="h-stat-l">shipped systems</div>
                </div>
                <div className="h-stat-sep"/>
                <div className="h-stat">
                  <div className="serif h-stat-v">{BIO.totalEssays}<span className="h-stat-u"> essays</span></div>
                  <div className="h-stat-l"><em style={{fontFamily:"'Instrument Serif',serif"}}>since {BIO.since}</em></div>
                </div>
              </div>
            </div>
            <div className="h-hero-r">
              <div className="h-portrait">
                <Photo kind="bench" rotation={2} className="h-portrait-frame"/>
                <div className="h-stamp">
                  <span className="mono">EST.</span>
                  <span className="serif">2017</span>
                </div>
                <div className="h-quote serif"><em>&ldquo;slow code reviews, fast CI&rdquo;</em></div>
                <div className="h-orbit">
                  <svg viewBox="0 0 140 140" width="140" height="140" className="h-orbit-svg">
                    <defs><path id="op" d="M 70,70 m -56,0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"/></defs>
                    <text fontSize="9.5" letterSpacing="2.4" fill="currentColor" fontFamily="JetBrains Mono">
                      <textPath href="#op">JAVA · KAFKA · POSTGRES · K8S · REDIS · SPRING · </textPath>
                    </text>
                  </svg>
                  <span className="h-orbit-dot"/>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* MARQUEE */}
      <section className="h-marq" aria-hidden="true">
        <div className="h-marq-track">
          {[...BIO.stack, ...BIO.stack].map((s, i) => (
            <span key={i} className="mono h-marq-item">{s}<span className="h-marq-star">✦</span></span>
          ))}
        </div>
      </section>

      {/* ON THE DESK */}
      <section className="h-sec">
        <Container>
          <Reveal>
            <div className="h-desk">
              <div className="mono h-desk-eb">ON THE DESK · APR 2026</div>
              <div className="h-desk-rule"/>
              {ON_THE_DESK.map((d, i) => (
                <div key={i} className="h-desk-row">
                  <span className="mono h-desk-l">{d.label}</span>
                  <span className="h-desk-arr mono">→</span>
                  <span className="serif h-desk-v"><em>{d.value}</em></span>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* FEATURED · FROM REAL PRODUCTION */}
      <section className="h-sec">
        <Container size="wide">
          <Eyebrow center><span style={{color:"var(--accent)"}}>✦ FEATURED · FROM REAL PRODUCTION</span></Eyebrow>
          <Reveal>
            <article className="h-feat" onClick={() => onOpenPost(heroEssay.slug)}>
              <div className="h-feat-blob"/>
              <div className="h-feat-eb mono">WAR STORY · APR 2026 · {heroEssay.readMins} MIN</div>
              <h2 className="serif h-feat-title">{heroEssay.title}</h2>
              <p className="h-feat-ex">{heroEssay.excerpt}</p>
              <div className="h-feat-meta">
                <span className="mono">{new Date(heroEssay.date).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}</span>
                <span className="mono">·</span>
                <span className="mono">{heroEssay.readMins} min read</span>
                <span className="h-feat-arr">Read essay <Ico name="arrow-right" size={14}/></span>
              </div>
            </article>
          </Reveal>
          <div className="h-sat">
            {sat.map((p, i) => (
              <Reveal key={p.slug} delay={i * .06}>
                <article className="h-sat-c" onClick={() => onOpenPost(p.slug)}>
                  <div className="h-sat-thumb"><Thumb topic={p.topic} date={p.date}/></div>
                  <div className="h-sat-body">
                    <div className="h-sat-eb mono">{p.topic.toUpperCase()} · {new Date(p.date).toLocaleDateString("en-GB",{month:"short",day:"numeric"}).toUpperCase()} · {p.readMins} MIN</div>
                    <h3 className="serif h-sat-t">{p.title}</h3>
                    <p className="h-sat-ex">{p.excerpt}</p>
                    <div className="h-sat-meta">
                      <div className="h-tags">{p.tags.map(t => <span key={t} className="mono h-tag">{t}</span>)}</div>
                      <span className="mono h-sat-arr">Read →</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* TOPIC STREAMS */}
      <section className="h-sec">
        <Container size="wide">
          <Eyebrow center><span style={{color:"var(--ink-mute)"}}>WRITING HERE SINCE <span style={{color:"var(--accent)"}}>{BIO.since}</span> · {BIO.totalEssays} ESSAYS</span></Eyebrow>
          <div className="h-topics">
            {TOPICS.map((t, ti) => {
              const posts = (byTopic[t.title] || []).slice(0, 3);
              if (!posts.length) return null;
              return (
                <Reveal key={t.id} delay={ti * .04}>
                  <div className="h-topic">
                    <div className="h-topic-head">
                      <div>
                        <div className="mono h-topic-eb"><span style={{color:"var(--accent)"}}>{t.num}</span> — {t.short} · <span style={{color:"var(--accent)"}}>{(byTopic[t.title]||[]).length} essays</span></div>
                        <h3 className="serif h-topic-title"><em>{t.lede}</em></h3>
                        <p className="h-topic-desc">{t.desc}</p>
                      </div>
                      <button className="h-topic-link" onClick={() => onNav("blog")}>All in this topic <Ico name="arrow-right" size={13}/></button>
                    </div>
                    <div className="h-topic-cards">
                      {posts.map(p => (
                        <article key={p.slug} className="h-card" onClick={() => onOpenPost(p.slug)}>
                          <div className="h-card-thumb"><Thumb topic={p.topic} date={p.date}/></div>
                          <div className="h-card-body">
                            <div className="mono h-card-eb">{(p.tags[0]||p.topic).toUpperCase()} · {new Date(p.date).toLocaleDateString("en-GB",{month:"short",day:"numeric"}).toUpperCase()}</div>
                            <h4 className="serif h-card-t">{p.title}</h4>
                            <p className="h-card-ex">{p.excerpt}</p>
                            <div className="h-tags">{p.tags.map(t => <span key={t} className="mono h-tag">{t}</span>)}</div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="h-sec">
        <Container size="wide">
          <Reveal>
            <div className="h-about">
              <div className="h-about-l"><Photo kind="office" ratio="1/1" rotation={-1.5}/></div>
              <div className="h-about-r">
                <Eyebrow num="MEET">THE AUTHOR</Eyebrow>
                <h2 className="serif h-about-name">Yaroslav Kladko</h2>
                <p className="h-about-bio">
                  Senior Java developer working in CET, writing here about backend engineering since 2021. Eight years of distributed systems, microservices, Kafka, Postgres, and the long thin strip in the middle of the stack. Prefers durable over clever.
                </p>
                <button className="h-about-link" onClick={() => onNav("about")}>More about me <Ico name="arrow-right" size={13}/></button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* CTA terminal */}
      <section className="h-sec">
        <Container size="wide">
          <Reveal>
            <div className="h-bottom-cta">
              <div className="h-bottom-cta-l">
                <Eyebrow num="03">What's next</Eyebrow>
                <h2 className="serif h-cta-title">Got a backend that's <em className="h-em">outgrown</em> itself?</h2>
                <p className="h-cta-sub">I take on one engagement at a time. If you're rebuilding a ledger, wrangling an event bus, or just need a senior pair of eyes — let's talk.</p>
                <button className="btn" onClick={() => onNav("about")}>Start a conversation <Ico name="arrow-right" size={14}/></button>
              </div>
              <div className="h-term">
                <div className="h-term-line"><span className="h-term-pr">$</span> whoami</div>
                <div className="h-term-out">yaroslav · senior-java-developer · @cet</div>
                <div className="h-term-line"><span className="h-term-pr">$</span> cat availability.txt</div>
                <div className="h-term-out">Open to staff-level backend &amp; platform roles<br/>Remote, CET timezone preferred<br/><span className="h-term-mute">// prefers long-horizon work</span></div>
                <div className="h-term-line"><span className="h-term-pr">$</span> <span className="h-term-caret">▋</span></div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <style>{`
        .h-hero { padding: 32px 0 80px; }
        .h-hero-grid { display: grid; grid-template-columns: 1.2fr .9fr; gap: 64px; align-items: center; }
        .h-hero-meta { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; margin-bottom: 32px; }
        .h-pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px 6px 10px;
          background: var(--bg-card); border: 1px solid var(--line); border-radius: 999px; font-size: 11px; color: var(--ink-body); }
        .h-pill-dot { width: 7px; height: 7px; border-radius: 50%; background: #6b8c5a; box-shadow: 0 0 0 3px color-mix(in srgb,#6b8c5a 25%,transparent); }
        .h-time { font-size: 11px; color: var(--ink-mute); }

        .h-h1 { font-size: clamp(54px, 8vw, 108px); line-height: .98; letter-spacing: -.035em; margin: 0 0 32px; color: var(--ink); text-wrap: balance; }
        .h-em { font-style: italic; font-weight: 300; color: var(--ink-body); font-family: 'Instrument Serif', serif; }
        .h-acc { position: relative; display: inline-block; color: var(--accent); }
        .h-acc::after { content: ""; position: absolute; left: -3%; right: -3%; bottom: 8%; height: 24%; background: var(--highlight); z-index: -1; transform: skew(-3deg); }

        .h-sub { font-size: 18px; line-height: 1.6; color: var(--ink-body); max-width: 52ch; margin: 0 0 36px; text-wrap: pretty; font-style: italic; font-family: 'Instrument Serif', serif; }
        .h-hero-cta { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 56px; }
        .h-stats { display: flex; align-items: flex-end; gap: 32px; padding-top: 22px; border-top: 1px dashed var(--line); }
        .h-stat-v { font-size: 44px; line-height: 1; letter-spacing: -.025em; color: var(--ink); display: inline-flex; align-items: baseline; gap: 4px; }
        .h-stat-u { font-size: 18px; color: var(--ink-mute); font-style: italic; }
        .h-stat-l { font-size: 12px; color: var(--ink-mute); margin-top: 6px; }
        .h-stat-sep { width: 1px; align-self: stretch; background: var(--line); }

        .h-hero-r { display: flex; justify-content: center; }
        .h-portrait { position: relative; width: 100%; max-width: 360px; aspect-ratio: 4/5; }
        .h-portrait-frame { transform: rotate(2deg); transition: transform .5s; }
        .h-portrait-frame:hover { transform: rotate(0) scale(1.02); }
        .h-stamp { position: absolute; top: 18px; right: 12px; background: var(--accent); color: #FBF4E2;
          padding: 8px 12px; border-radius: 4px; line-height: 1; transform: rotate(4deg); z-index: 2;
          display: flex; flex-direction: column; align-items: flex-end; }
        .h-stamp .mono { font-size: 9px; letter-spacing: .15em; opacity: .85; }
        .h-stamp .serif { font-size: 18px; margin-top: 2px; }
        .h-quote { position: absolute; left: 14px; bottom: 14px; background: var(--bg);
          padding: 6px 12px; border-radius: 6px; font-size: 14px; color: var(--ink-body);
          box-shadow: var(--shadow-1); max-width: 240px; z-index: 2; }

        .h-orbit { position: absolute; right: -36px; bottom: -36px; color: var(--ink); }
        .h-orbit-svg { animation: spin 22s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .h-orbit-dot { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); width: 18px; height: 18px; border-radius: 50%; background: var(--accent); }

        .h-marq { padding: 16px 0; border-top: 1px dashed var(--line); border-bottom: 1px dashed var(--line); overflow: hidden;
          mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent); position: relative; z-index: 2; }
        .h-marq-track { display: flex; gap: 40px; animation: marq 38s linear infinite; white-space: nowrap; }
        @keyframes marq { to { transform: translateX(-50%); } }
        .h-marq-item { font-size: 13px; color: var(--ink-body); display: inline-flex; align-items: center; gap: 40px; }
        .h-marq-star { color: var(--accent); font-size: 9px; }

        .h-sec { padding: 96px 0; }

        /* On the desk */
        .h-desk { background: var(--bg-card); border: 1px solid var(--line); border-radius: var(--radius);
          padding: 32px 36px; max-width: 760px; margin: 0 auto; box-shadow: var(--shadow-1); }
        .h-desk-eb { color: var(--accent); font-size: 11px; letter-spacing: .12em; margin-bottom: 14px; }
        .h-desk-rule { height: 0; border-top: 2px solid var(--ink); margin-bottom: 18px; }
        .h-desk-row { display: grid; grid-template-columns: 110px 24px 1fr; align-items: baseline; gap: 12px; padding: 8px 0; border-bottom: 1px dashed var(--line); }
        .h-desk-row:last-child { border-bottom: 0; }
        .h-desk-l { font-size: 13px; color: var(--accent); font-weight: 500; }
        .h-desk-arr { color: var(--ink-mute); }
        .h-desk-v { font-size: 19px; color: var(--ink); line-height: 1.4; }

        /* Featured hero card */
        .h-feat { position: relative; background: var(--bg-deep); color: #F2EBDC; border-radius: var(--radius);
          padding: 56px; min-height: 440px; display: flex; flex-direction: column; cursor: pointer;
          overflow: hidden; box-shadow: var(--shadow-2); border: 1px solid #2A241A; transition: transform .3s; }
        .h-feat:hover { transform: translateY(-2px); }
        .h-feat:hover .h-feat-blob { transform: rotate(8deg) scale(1.06); }
        .h-feat:hover .h-feat-arr { gap: 12px; }
        .h-feat-blob { position: absolute; top: -30%; right: -15%; width: 70%; aspect-ratio: 1;
          background: radial-gradient(circle at 30% 30%, var(--accent), transparent 65%); opacity: .35; transition: transform .6s; }
        .h-feat-eb { color: var(--accent-hi); font-size: 11px; letter-spacing: .15em; margin-bottom: 24px; position: relative; z-index: 1; }
        .h-feat-title { font-size: clamp(36px, 5vw, 56px); font-weight: 400; line-height: 1.05; letter-spacing: -.02em; margin: 0 0 20px; max-width: 22ch; position: relative; z-index: 1; text-wrap: balance; }
        .h-feat-ex { font-size: 17px; line-height: 1.6; color: rgba(242,235,220,.78); margin: 0 0 auto; max-width: 56ch; position: relative; z-index: 1; font-style: italic; font-family: 'Instrument Serif', serif; }
        .h-feat-meta { display: flex; align-items: center; gap: 10px; font-size: 11px; color: rgba(242,235,220,.55); padding-top: 32px; position: relative; z-index: 1; flex-wrap: wrap; }
        .h-feat-arr { margin-left: auto; display: inline-flex; align-items: center; gap: 8px; color: #F2EBDC; font-size: 13px; font-family: 'Inter',sans-serif; transition: gap .25s; }

        /* Satellite cards */
        .h-sat { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 24px; }
        .h-sat-c { display: flex; flex-direction: column; background: var(--bg-card);
          border: 1px solid color-mix(in srgb, var(--accent) 30%, var(--line));
          border-radius: var(--radius); overflow: hidden; cursor: pointer;
          transition: transform .25s, border-color .25s, box-shadow .25s; }
        .h-sat-c:hover { transform: translateY(-3px); border-color: var(--accent); box-shadow: var(--shadow-2); }
        .h-sat-thumb { aspect-ratio: 16/10; background: var(--bg-deep); }
        .h-sat-body { padding: 24px 26px 22px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
        .h-sat-eb { font-size: 10px; letter-spacing: .12em; color: var(--accent); }
        .h-sat-t { font-size: 26px; font-weight: 400; line-height: 1.15; letter-spacing: -.015em; margin: 0; text-wrap: balance; }
        .h-sat-ex { font-size: 14px; line-height: 1.55; color: var(--ink-body); margin: 0; max-width: 60ch; }
        .h-sat-meta { display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 12px; gap: 12px; flex-wrap: wrap; }
        .h-sat-arr { font-size: 11px; color: var(--ink-mute); }

        /* Tags */
        .h-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .h-tag { font-size: 10px; padding: 3px 9px; border-radius: 4px; background: var(--bg);
          color: var(--ink-body); border: 1px solid var(--line); letter-spacing: .03em; }

        /* Topics */
        .h-topics { display: flex; flex-direction: column; gap: 56px; }
        .h-topic { padding: 40px 0; border-top: 1px solid var(--line); }
        .h-topic:last-child { border-bottom: 1px solid var(--line); }
        .h-topic-head { display: flex; justify-content: space-between; align-items: end; gap: 32px; margin-bottom: 28px; flex-wrap: wrap; }
        .h-topic-eb { font-size: 11px; letter-spacing: .12em; color: var(--ink-mute); margin-bottom: 8px; }
        .h-topic-title { font-size: 38px; font-weight: 400; letter-spacing: -.02em; margin: 0 0 8px; line-height: 1.05; }
        .h-topic-desc { font-size: 14px; color: var(--ink-body); margin: 0; max-width: 50ch; }
        .h-topic-link { background: 0; border: 0; padding: 8px 0; font: inherit; font-size: 13px; font-weight: 500;
          color: var(--ink); cursor: pointer; display: inline-flex; align-items: center; gap: 8px;
          border-bottom: 1px solid var(--ink); transition: color .2s, border-color .2s, gap .2s; }
        .h-topic-link:hover { color: var(--accent); border-color: var(--accent); gap: 12px; }
        .h-topic-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .h-card { background: var(--bg-card); border: 1px solid var(--line); border-radius: var(--radius);
          overflow: hidden; cursor: pointer; display: flex; flex-direction: column;
          transition: transform .25s, border-color .25s, box-shadow .25s; }
        .h-card:hover { transform: translateY(-4px); border-color: var(--accent); box-shadow: var(--shadow-2); }
        .h-card-thumb { aspect-ratio: 16/10; background: var(--bg-deep); }
        .h-card-body { padding: 20px 22px 22px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
        .h-card-eb { font-size: 10px; letter-spacing: .12em; color: var(--accent); }
        .h-card-t { font-size: 22px; font-weight: 400; line-height: 1.2; letter-spacing: -.015em; margin: 0; text-wrap: balance; }
        .h-card-ex { font-size: 13.5px; line-height: 1.55; color: var(--ink-body); margin: 0; }

        /* About preview */
        .h-about { display: grid; grid-template-columns: 280px 1fr; gap: 56px; align-items: center; }
        .h-about-name { font-size: 48px; font-weight: 400; letter-spacing: -.02em; margin: 0 0 16px; }
        .h-about-bio { font-size: 17px; line-height: 1.65; color: var(--ink-body); margin: 0 0 24px; max-width: 56ch; font-family: 'Instrument Serif', serif; font-style: italic; }
        .h-about-link { background: 0; border: 0; padding: 8px 0; font: inherit; font-size: 14px; font-weight: 500;
          color: var(--ink); cursor: pointer; display: inline-flex; align-items: center; gap: 8px;
          border-bottom: 1px solid var(--ink); transition: color .2s, border-color .2s, gap .2s; }
        .h-about-link:hover { color: var(--accent); border-color: var(--accent); gap: 12px; }

        /* CTA terminal */
        .h-bottom-cta { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center;
          padding: 64px; background: var(--bg-card); border: 1px solid var(--line); border-radius: var(--radius); }
        .h-cta-title { font-size: clamp(32px, 4vw, 48px); font-weight: 400; letter-spacing: -.02em; line-height: 1.1; margin: 8px 0 18px; }
        .h-cta-sub { font-size: 16px; color: var(--ink-body); line-height: 1.6; margin: 0 0 28px; max-width: 50ch; }
        .h-term { background: var(--bg-deep); color: #F2EBDC; padding: 28px; border-radius: var(--radius); font-family: 'JetBrains Mono', monospace; font-size: 14px; }
        .h-term-line { margin-bottom: 4px; }
        .h-term-pr { color: var(--accent-hi); margin-right: 10px; }
        .h-term-out { color: rgba(242,235,220,.7); margin: 0 0 18px 22px; line-height: 1.6; }
        .h-term-mute { color: rgba(242,235,220,.4); }
        .h-term-caret { display: inline-block; animation: blink 1s step-end infinite; }
        @keyframes blink { 50% { opacity: 0; } }

        @media (max-width: 960px) {
          .h-hero-grid { grid-template-columns: 1fr; gap: 48px; }
          .h-hero-r { justify-content: flex-start; }
          .h-sat, .h-topic-cards { grid-template-columns: 1fr; }
          .h-about, .h-bottom-cta { grid-template-columns: 1fr; padding: 32px; }
          .h-stats { flex-wrap: wrap; gap: 20px; }
          .h-stat-sep { display: none; }
          .h-feat { padding: 36px 28px; }
          .h-desk { padding: 24px; }
          .h-desk-row { grid-template-columns: 1fr; gap: 2px; }
          .h-desk-arr { display: none; }
        }
      `}</style>
    </div>
  );
}
window.Home = Home;
