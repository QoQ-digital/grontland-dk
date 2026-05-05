// App — routing + theme tweaks

const TWEAK_DEFAULTS = window.__TWEAK_DEFAULTS;

function applyTweaks(t) {
  document.documentElement.setAttribute("data-theme", t.dark ? "dark" : "light");
  let g = document.getElementById("no-grain");
  if (!t.grain && !g) {
    g = document.createElement("style"); g.id = "no-grain";
    g.textContent = "body::before{opacity:0!important}body::after{opacity:0!important}";
    document.head.appendChild(g);
  } else if (t.grain && g) g.remove();
}

function App() {
  const [t, setT] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = useState("home");
  const [slug, setSlug] = useState(null);

  useEffect(() => { applyTweaks(t); }, [t]);

  const nav = (to) => { setRoute(to); setSlug(null); setTimeout(() => window.scrollTo({top:0,behavior:"instant"}),10); };
  const open = (s) => { setSlug(s); setRoute("post"); setTimeout(() => window.scrollTo({top:0,behavior:"instant"}),10); };

  return (
    <>
      <Nav route={route} onNav={nav} dark={t.dark} onToggleTheme={() => setT("dark", !t.dark)}/>
      <main>
        {route === "home"  && <Home key="h" onNav={nav} onOpenPost={open}/>}
        {route === "blog"  && <Blog key="b" onOpenPost={open}/>}
        {route === "about" && <About key="a"/>}
        {route === "post"  && <Post key={slug} slug={slug} onBack={() => nav("blog")} onOpenPost={open}/>}
      </main>
      <Footer onNav={nav}/>
      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme"/>
        <TweakToggle label="Dark mode" value={t.dark} onChange={(v) => setT("dark", v)}/>
        <TweakToggle label="Paper grain" value={t.grain} onChange={(v) => setT("grain", v)}/>
        <TweakSection label="Jump to page"/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
          {["home","blog","about"].map(r =>
            <TweakButton key={r} label={r[0].toUpperCase()+r.slice(1)} secondary={route!==r} onClick={() => nav(r)}/>
          )}
        </div>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
