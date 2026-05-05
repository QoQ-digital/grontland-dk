// Individual post — editorial reading

function Post({ slug, onBack, onOpenPost }) {
  const post = POSTS.find(p => p.slug === slug) || POSTS[0];
  const [progress, setProgress] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const onS = () => {
      if (!ref.current) return;
      const el = ref.current;
      const top = el.offsetTop;
      const h = el.offsetHeight - window.innerHeight;
      const y = Math.max(0, window.scrollY - top);
      setProgress(Math.min(1, y / Math.max(1, h)));
    };
    onS(); window.addEventListener("scroll", onS, { passive: true });
    return () => window.removeEventListener("scroll", onS);
  }, [slug]);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  const related = POSTS.filter(p => p.slug !== post.slug && p.topic === post.topic).slice(0, 2);
  const fallback = POSTS.filter(p => p.slug !== post.slug).slice(0, 2);
  const recs = related.length ? related : fallback;

  return (
    <div className="fade-up">
      <div className="po-prog"><div className="po-prog-bar" style={{ width: `${progress*100}%` }}/></div>
      <article ref={ref}>
        <Container size="narrow">
          <button className="po-back" onClick={onBack}>← Back to writing</button>
          <div className="po-topic mono">{post.topic}</div>
          <h1 className="serif po-title">{post.title}</h1>
          <p className="po-deck">{post.excerpt}</p>
          <div className="po-byline">
            <div>
              <div className="po-byline-name">By Yaroslav Kladko</div>
              <div className="mono po-byline-meta">
                {new Date(post.date).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})} · {post.readMins} min read
              </div>
            </div>
            <div className="po-tags">
              {post.tags.map(t => <span key={t} className="mono po-tag">{t}</span>)}
            </div>
          </div>

          <div className="po-body">
            <p className="po-lead"><span className="po-cap serif">T</span>his essay began as a pull-request comment that wouldn't fit in the review box. You've seen it. A file opens, your eyes catch a familiar pattern, and something small in you gives up.</p>
            <p>For most of the last decade, the default skeleton for a backend has been the same: a <code>Controller</code> thin-wrapping the web, a <code>Service</code> holding the &ldquo;business logic,&rdquo; a <code>Repository</code> talking to the database. It's on the whiteboard at every architecture onboarding. It ships in every tutorial. And it is, quietly, mostly broken.</p>
            <h2 className="serif">The promise we were sold</h2>
            <p>When the pattern landed, the pitch was coherent. Separating concerns would let us swap any layer — the database, the transport, even the entire UI — without disturbing the others. In practice, how many times have you swapped your database? Be honest. I've done it once, in eight years.</p>
            <blockquote className="po-quote serif"><em>The service layer isn't protecting us from change. It's protecting us from noticing how little changed.</em></blockquote>
            <p>What the layering does, reliably, is flatten domain concepts into bags of procedures. The <code>Order</code> entity becomes a row in a table. The rules that make an order an order — when it can be cancelled, who pays what, how taxes compose — wander off into a <code>OrderService</code>, then a <code>CheckoutService</code>, then a <code>TaxService</code>, until you're three classes deep in a method called <code>processOrderInternal</code>.</p>
            <h2 className="serif">What I reach for instead</h2>
            <p>Three things, in roughly this order, when a team I'm joining asks where to put the code:</p>
            <ol>
              <li><strong>Write the domain as aggregates, not services.</strong> Give the concept a noun, give it methods, give it a home.</li>
              <li><strong>Keep orchestration explicit and dumb.</strong> When two aggregates must dance, name the dance — but keep it thin. It coordinates; it does not decide.</li>
              <li><strong>Let the edges be edges.</strong> The HTTP layer is a translator, not a place for business logic.</li>
            </ol>
            <p>None of this is new. Eric Evans wrote most of it in 2003. What's new is how reliably our defaults steer us away from it.</p>
            <div className="po-sign serif"><em>— Yaroslav, on a train from Lviv.</em></div>
          </div>

          <div className="po-rel">
            <Eyebrow>Keep reading</Eyebrow>
            <div className="po-rel-grid">
              {recs.map(r => (
                <article key={r.slug} className="po-rel-c" onClick={() => onOpenPost(r.slug)}>
                  <div className="mono po-rel-meta">{r.topic} · {r.readMins} min</div>
                  <h3 className="serif po-rel-title">{r.title}</h3>
                  <p className="po-rel-ex">{r.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </article>
      <style>{`
        .po-prog { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 60; }
        .po-prog-bar { height: 100%; background: var(--accent); transition: width .1s linear; }
        .po-back { background: 0; border: 0; padding: 0; font: inherit; font-size: 13px; font-weight: 500;
          color: var(--ink-body); cursor: pointer; margin: 24px 0 32px; }
        .po-back:hover { color: var(--accent); }
        .po-topic { font-size: 11px; letter-spacing: .15em; text-transform: uppercase; color: var(--accent); margin-bottom: 16px; }
        .po-title { font-size: clamp(40px, 6vw, 72px); font-weight: 400; letter-spacing: -.03em; line-height: 1.02; margin: 0 0 24px; text-wrap: balance; }
        .po-deck { font-size: 21px; color: var(--ink-body); line-height: 1.5; margin: 0 0 32px; max-width: 38em;
          font-family: 'Instrument Serif', serif; font-style: italic; }
        .po-byline { display: flex; justify-content: space-between; align-items: center; padding: 18px 0;
          border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); margin-bottom: 56px; gap: 16px; flex-wrap: wrap; }
        .po-byline-name { font-size: 14px; font-weight: 500; }
        .po-byline-meta { font-size: 11px; color: var(--ink-mute); margin-top: 2px; letter-spacing: .03em; }
        .po-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .po-tag { font-size: 10px; padding: 4px 10px; border-radius: 4px; background: var(--bg-card); border: 1px solid var(--line); color: var(--ink-body); }

        .po-body { font-size: 19px; line-height: 1.75; color: var(--ink); font-family: 'Instrument Serif', serif; font-weight: 400; }
        .po-body p { margin: 0 0 28px; text-wrap: pretty; }
        .po-body h2 { font-size: 30px; font-weight: 400; letter-spacing: -.015em; margin: 56px 0 20px; line-height: 1.2; }
        .po-body ol { padding-left: 24px; margin: 0 0 32px; }
        .po-body li { margin-bottom: 14px; }
        .po-body strong { font-weight: 600; font-style: normal; font-family: 'Inter', sans-serif; font-size: .92em; }
        .po-body code { font-family: 'JetBrains Mono', monospace; font-size: .78em; background: var(--bg-card);
          border: 1px solid var(--line); padding: 1px 6px; border-radius: 4px; color: var(--accent); }
        .po-lead { font-size: 21px; }
        .po-cap { float: left; font-size: 84px; line-height: .85; padding: 6px 12px 0 0; color: var(--accent); }
        .po-quote { font-size: 28px; line-height: 1.3; color: var(--ink); padding: 32px 0;
          margin: 40px auto; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line);
          text-align: center; max-width: 24em; }
        .po-sign { margin: 64px 0 0; padding-top: 32px; border-top: 1px solid var(--line); font-size: 20px; color: var(--ink-body); }

        .po-rel { margin-top: 96px; }
        .po-rel-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .po-rel-c { padding: 28px; background: var(--bg-card); border: 1px solid var(--line); border-radius: var(--radius); cursor: pointer; transition: transform .25s, border-color .25s; }
        .po-rel-c:hover { transform: translateY(-3px); border-color: var(--accent); }
        .po-rel-meta { font-size: 11px; color: var(--ink-mute); letter-spacing: .03em; margin-bottom: 10px; text-transform: uppercase; }
        .po-rel-title { font-size: 22px; font-weight: 400; line-height: 1.2; letter-spacing: -.015em; margin: 0 0 10px; }
        .po-rel-ex { font-size: 14px; color: var(--ink-body); line-height: 1.55; margin: 0; }
        @media (max-width: 720px) {
          .po-rel-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
window.Post = Post;
