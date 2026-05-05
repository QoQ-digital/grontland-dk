// About — A.01 → A.08 per brief

function About() {
  return (
    <div className="fade-up">
      {/* A.01 */}
      <section className="ab-sec ab-hero">
        <Container size="wide">
          <Eyebrow num="A.01">About</Eyebrow>
          <div className="ab-hero-grid">
            <div className="ab-hero-l">
              <h1 className="serif ab-h1">
                Eight years of <em className="ab-em">backend</em>, and counting.
              </h1>
              <p className="ab-lead">
                I'm Yaroslav. I write here about the parts of backend engineering that don't fit on
                a slide deck — how systems actually behave under load, where the abstractions leak,
                and why the boring decisions (idempotency, retries, observability) are the ones that
                decide whether you sleep on Friday.
              </p>
              <p className="ab-lead">
                Eight years of Java, Kotlin, Kafka, Postgres, and the long thin strip in the middle
                of the stack. I prefer durable over clever, and I think most outages have a one-line
                root cause hidden under three layers of polite ceremony.
              </p>
            </div>
            <aside className="ab-info">
              {[
                ["BASED", "Europe · CET timezone"],
                ["ROLE", "Senior Java Developer"],
                ["SINCE", "2017"],
                ["LANGUAGES", "Ukrainian · English (C1) · Russian"],
              ].map(([k,v]) => (
                <div key={k} className="ab-info-row">
                  <span className="mono ab-info-k">{k}</span>
                  <span className="ab-info-v">{v}</span>
                </div>
              ))}
              <div className="ab-info-row">
                <span className="mono ab-info-k">CONTACT</span>
                <a className="ab-info-v ab-info-mail" href={`mailto:${BIO.email}`}>{BIO.email}</a>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* A.02 */}
      <section className="ab-sec">
        <Container size="wide">
          <Eyebrow num="A.02">A photo and a thought</Eyebrow>
          <div className="ab-photo-grid">
            <Photo kind="rooftop" ratio="4/5" className="ab-photo-bw"/>
            <div className="ab-quote-wrap">
              <blockquote className="serif ab-quote">
                <em>&ldquo;The best architecture is the one you can throw away in two years without crying.&rdquo;</em>
              </blockquote>
              <div className="mono ab-quote-att">— me, on most Mondays</div>
            </div>
          </div>
        </Container>
      </section>

      {/* A.03 */}
      <section className="ab-sec">
        <Container>
          <Eyebrow num="A.03">Operating principles</Eyebrow>
          <h2 className="serif ab-h2">How I think about systems.</h2>
          <ol className="ab-prin">
            {PRINCIPLES.map(p => (
              <li key={p.n} className="ab-prin-row">
                <span className="mono ab-prin-n">{p.n}</span>
                <div>
                  <p className="serif ab-prin-t"><em>{p.text}</em></p>
                  <p className="mono ab-prin-g">{p.gloss}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* A.04 */}
      <section className="ab-sec">
        <Container>
          <Eyebrow num="A.04">Currently exploring · Q2 2026</Eyebrow>
          <h2 className="serif ab-h2">What's on my mind right now.</h2>
          <div className="ab-rows">
            {CURRENTLY.map((r, i) => (
              <div key={i} className="ab-row">
                <span className="mono ab-row-k">{r.label}</span>
                <span className="mono ab-row-arr">→</span>
                <span className="ab-row-v">{r.value}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* A.05 */}
      <section className="ab-sec">
        <Container>
          <Eyebrow num="A.05">Stack I reach for</Eyebrow>
          <p className="ab-stack-intro serif"><em>Opinionated, not dogmatic. I'll use the right tool for the job — but these are the ones I've earned scars with.</em></p>
          <div className="ab-rows">
            {STACK_GROUPS.map(g => (
              <div key={g.label} className="ab-row">
                <span className="mono ab-row-k">{g.label}</span>
                <span className="mono ab-row-arr">→</span>
                <span className="ab-row-v">{g.value}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* A.06 */}
      <section className="ab-sec">
        <Container size="wide">
          <Eyebrow num="A.06">Off-hours</Eyebrow>
          <h2 className="serif ab-h2">Outside the IDE.</h2>
          <div className="ab-off">
            <div className="ab-gallery">
              <Photo kind="bench"   caption={`01 / ${GALLERY[0].label}`} ratio="4/3"/>
              <Photo kind="tennis"  caption={`02 / ${GALLERY[1].label}`} ratio="4/3"/>
              <Photo kind="dubai"   caption={`03 / ${GALLERY[2].label}`} ratio="4/3"/>
              <Photo kind="rooftop" caption={`04 / ${GALLERY[3].label}`} ratio="4/3"/>
            </div>
            <div className="ab-rows ab-rows-off">
              {HOBBIES.map(h => (
                <div key={h.label} className="ab-row">
                  <span className="mono ab-row-k">{h.label}</span>
                  <span className="mono ab-row-arr">→</span>
                  <span className="ab-row-v">{h.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* A.07 */}
      <section className="ab-sec">
        <Container>
          <Eyebrow num="A.07">Reading & influences</Eyebrow>
          <h2 className="serif ab-h2">Books and writers that shaped how I think.</h2>
          <ul className="ab-read">
            {READING.map((r, i) => (
              <li key={i} className="ab-read-row">
                <div className="ab-read-l">
                  {r.site
                    ? <strong className="ab-read-site">{r.title}</strong>
                    : <em className="serif ab-read-t">{r.title}</em>}
                  <span className="ab-read-by"> — {r.author}</span>
                </div>
                <span className="mono ab-read-note">{r.note}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* A.08 */}
      <section className="ab-sec ab-fin">
        <Container>
          <Eyebrow num="A.08">Get in touch</Eyebrow>
          <p className="serif ab-fin-line">
            <em>Want to talk about a backend that's outgrown itself, or just disagree with something I wrote? </em>
            <a href={`mailto:${BIO.email}`} className="ab-fin-mail">{BIO.email}</a>
            <em> · </em>
            <a href="#" onClick={(e)=>e.preventDefault()} className="ab-fin-link">LinkedIn</a>.
          </p>
        </Container>
      </section>

      <style>{`
        .ab-sec { padding: 80px 0; border-top: 1px solid var(--line); }
        .ab-hero { padding-top: 32px; border-top: 0; }
        .ab-h1 { font-size: clamp(44px, 6.5vw, 84px); font-weight: 400; letter-spacing: -.03em; line-height: 1.02; margin: 0 0 32px; max-width: 18ch; }
        .ab-em { font-style: italic; color: var(--accent); font-weight: 300; }
        .ab-h2 { font-size: clamp(30px, 3.5vw, 44px); font-weight: 400; letter-spacing: -.02em; margin: 0 0 36px; line-height: 1.1; }
        .ab-lead { font-size: 18px; color: var(--ink-body); line-height: 1.65; max-width: 56ch; margin: 0 0 18px; font-family: 'Instrument Serif', serif; font-style: italic; }

        .ab-hero-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 56px; align-items: start; }
        .ab-info { background: var(--bg-card); border: 1px solid var(--line); border-radius: var(--radius); padding: 24px 26px;
          position: sticky; top: 80px; box-shadow: var(--shadow-1); }
        .ab-info-row { display: grid; grid-template-columns: 90px 1fr; gap: 12px; padding: 14px 0; border-bottom: 1px dashed var(--line); align-items: baseline; }
        .ab-info-row:last-child { border-bottom: 0; }
        .ab-info-k { font-size: 10px; letter-spacing: .12em; color: var(--ink-mute); }
        .ab-info-v { font-size: 14px; color: var(--ink); }
        .ab-info-mail { color: var(--accent); text-decoration: none; border-bottom: 1px dashed var(--accent); padding-bottom: 1px; }

        /* A.02 */
        .ab-photo-grid { display: grid; grid-template-columns: 7fr 5fr; gap: 56px; align-items: center; }
        .ab-photo-bw { filter: grayscale(1) contrast(1.05); }
        .ab-quote { font-size: clamp(28px, 3.4vw, 40px); font-style: italic; line-height: 1.25; margin: 0 0 16px; color: var(--ink); text-wrap: balance; }
        .ab-quote-att { font-size: 12px; color: var(--ink-mute); letter-spacing: .03em; }

        /* A.03 */
        .ab-prin { list-style: none; padding: 0; margin: 0; }
        .ab-prin-row { display: grid; grid-template-columns: 56px 1fr; gap: 24px; padding: 24px 0; border-bottom: 1px dashed var(--line); align-items: baseline; }
        .ab-prin-n { font-size: 14px; color: var(--accent); font-weight: 500; padding-top: 6px; }
        .ab-prin-t { font-size: 22px; line-height: 1.4; color: var(--ink); margin: 0 0 6px; text-wrap: pretty; }
        .ab-prin-g { font-size: 12px; color: var(--ink-mute); margin: 0; letter-spacing: .03em; }

        /* shared rows */
        .ab-rows { display: flex; flex-direction: column; }
        .ab-row { display: grid; grid-template-columns: 130px 28px 1fr; gap: 16px; padding: 16px 0; border-bottom: 1px dashed var(--line); align-items: baseline; }
        .ab-row:last-child { border-bottom: 0; }
        .ab-row-k { font-size: 11px; letter-spacing: .12em; color: var(--accent); font-weight: 500; }
        .ab-row-arr { color: var(--ink-mute); }
        .ab-row-v { font-size: 16px; color: var(--ink); line-height: 1.5; }
        .ab-stack-intro { font-size: 18px; color: var(--ink-body); line-height: 1.55; margin: 0 0 24px; max-width: 60ch; }

        /* A.06 off-hours */
        .ab-off { display: grid; grid-template-columns: 1.5fr 1fr; gap: 48px; align-items: start; }
        .ab-gallery { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .ab-rows-off .ab-row { grid-template-columns: 100px 28px 1fr; }

        /* A.07 reading */
        .ab-read { list-style: none; padding: 0; margin: 0; }
        .ab-read-row { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; padding: 16px 0; border-bottom: 1px dashed var(--line); align-items: baseline; }
        .ab-read-t { font-size: 19px; color: var(--ink); }
        .ab-read-site { font-family: 'JetBrains Mono', monospace; font-size: 15px; color: var(--accent); font-weight: 500; }
        .ab-read-by { font-size: 14px; color: var(--ink-body); }
        .ab-read-note { font-size: 12px; color: var(--ink-mute); letter-spacing: .03em; }

        /* A.08 */
        .ab-fin-line { font-size: clamp(20px, 2.4vw, 28px); line-height: 1.5; color: var(--ink); margin: 0; max-width: 40em; }
        .ab-fin-mail { color: var(--accent); text-decoration: none; border-bottom: 1px solid var(--accent); font-style: normal; font-family: 'JetBrains Mono', monospace; font-size: .8em; padding-bottom: 2px; }
        .ab-fin-link { color: var(--accent); text-decoration: none; border-bottom: 1px solid var(--accent); font-style: normal; padding-bottom: 2px; }

        @media (max-width: 820px) {
          .ab-hero-grid, .ab-photo-grid, .ab-off { grid-template-columns: 1fr; gap: 32px; }
          .ab-info { position: static; }
          .ab-row { grid-template-columns: 1fr; gap: 4px; }
          .ab-row-arr { display: none; }
          .ab-prin-row { grid-template-columns: 36px 1fr; gap: 16px; }
          .ab-read-row { grid-template-columns: 1fr; gap: 4px; }
        }
      `}</style>
    </div>
  );
}
window.About = About;
