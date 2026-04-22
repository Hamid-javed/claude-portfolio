// Nav + Tweaks panel.

function Nav() {
  const [scrolled, setScrolled] = React.useState(false);
  const [active, setActive] = React.useState('home');
  React.useEffect(() => {
    const s = () => setScrolled(window.scrollY > 40);
    s();
    window.addEventListener('scroll', s, { passive: true });

    const ids = ['home','about','skills','work','xp','contact'];
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener('scroll', s); io.disconnect(); };
  }, []);
  const links = [
    ['01','home','home'], ['02','about','about'], ['03','skills','skills'],
    ['04','work','work'], ['05','xp','experience'],
  ];
  return (
    <nav className={"nav " + (scrolled ? 'scrolled' : '')}>
      <a href="#home" className="logo"><span className="mark">HJ</span><span>Hamid</span></a>
      <div className="links">
        {links.map(([n, id, label]) => (
          <a key={id} href={'#' + id} data-idx={n} className={"link " + (active === id ? 'active' : '')}>{label}</a>
        ))}
      </div>
      <a href="#contact" className="btn hire mono">Contact</a>
    </nav>
  );
}

function TweaksPanel({ tweaks, setTweaks, onPersist }) {
  const [open, setOpen] = React.useState(false);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onMsg = (e) => {
      if (!e.data) return;
      if (e.data.type === '__activate_edit_mode') setVisible(true);
      if (e.data.type === '__deactivate_edit_mode') { setVisible(false); setOpen(false); }
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const change = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    onPersist(next);
  };

  if (!visible) return null;
  return (
    <div className={"tweaks " + (open ? 'open' : '')}>
      <button className="tweaks-toggle" onClick={() => setOpen(o => !o)}>
        <span>Tweaks</span><span className="tweaks-chev">{open ? '×' : '⚙'}</span>
      </button>
      {open && (
        <div className="tweaks-body">
          <div className="tw-group">
            <div className="tw-label">accent hue</div>
            <div className="tw-hues">
              {[['green',145],['cyan',175],['lime',115],['teal',190]].map(([n, h]) => (
                <button key={h} className={"tw-swatch " + (tweaks.hue === h ? 'on' : '')} onClick={() => change('hue', h)}>
                  <span style={{ background: `oklch(0.82 0.25 ${h})` }} />
                  <span className="tw-sw-l">{n}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="tw-group">
            <div className="tw-label">hero background</div>
            <div className="tw-seg">
              {['particles','code','grid'].map(v => (
                <button key={v} className={"tw-seg-btn " + (tweaks.bg === v ? 'on' : '')} onClick={() => change('bg', v)}>{v}</button>
              ))}
            </div>
          </div>

          <div className="tw-group">
            <div className="tw-label">animations</div>
            <div className="tw-seg">
              {[['on',true],['off',false]].map(([l, v]) => (
                <button key={l} className={"tw-seg-btn " + (tweaks.anim === v ? 'on' : '')} onClick={() => change('anim', v)}>{l}</button>
              ))}
            </div>
          </div>

          <div className="tw-group">
            <div className="tw-label">custom cursor</div>
            <div className="tw-seg">
              {[['on',true],['off',false]].map(([l, v]) => (
                <button key={l} className={"tw-seg-btn " + (tweaks.cursor === v ? 'on' : '')} onClick={() => change('cursor', v)}>{l}</button>
              ))}
            </div>
          </div>

          <div className="tw-group">
            <div className="tw-label">loading screen</div>
            <div className="tw-seg">
              <button className={"tw-seg-btn " + (tweaks.loader ? 'on' : '')} onClick={() => change('loader', true)}>on</button>
              <button className={"tw-seg-btn " + (!tweaks.loader ? 'on' : '')} onClick={() => change('loader', false)}>off</button>
              <button className="tw-seg-btn" onClick={() => { sessionStorage.removeItem('loader-seen'); location.reload(); }}>replay</button>
            </div>
          </div>

          <div className="tw-group">
            <div className="tw-label">loader style</div>
            <div className="tw-seg tw-seg-wrap">
              {[['name','name'],['counter','000'],['grid','grid'],['sweep','sweep']].map(([v, l]) => (
                <button key={v} className={"tw-seg-btn " + ((tweaks.loaderStyle || 'name') === v ? 'on' : '')} onClick={() => { change('loaderStyle', v); sessionStorage.removeItem('loader-seen'); setTimeout(() => location.reload(), 120); }}>{l}</button>
              ))}
            </div>
          </div>
        </div>
      )}
      <style>{`
        .tweaks { position: fixed; bottom: 24px; right: 24px; z-index: 300; font-family: var(--font-mono); }
        .tweaks-toggle { display: inline-flex; align-items: center; gap: 10px; padding: 10px 18px; background: var(--bg-1); border: 1px solid var(--accent); color: var(--accent); cursor: pointer; font-size: 12px; letter-spacing: 0.05em; box-shadow: 0 4px 24px rgba(0,0,0,0.4); border-radius: var(--r-pill); }
        .tweaks-toggle:hover { background: var(--accent); color: var(--bg); }
        .tweaks-chev { font-size: 14px; line-height: 1; }
        .tweaks-body { position: absolute; bottom: 48px; right: 0; width: 280px; background: var(--bg-1); border: 1px solid var(--line); padding: 18px; display: flex; flex-direction: column; gap: 16px; box-shadow: 0 8px 40px rgba(0,0,0,0.5); border-radius: var(--r-lg); }
        .tw-label { font-size: 10px; color: var(--ink-2); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px; }
        .tw-label::before { content: '// '; color: var(--accent); }
        .tw-hues { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
        .tw-swatch { background: transparent; border: 1px solid var(--line); padding: 6px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 4px; border-radius: var(--r-md); }
        .tw-swatch.on { border-color: var(--accent); }
        .tw-swatch span:first-child { display: block; width: 22px; height: 22px; border-radius: 50%; }
        .tw-sw-l { font-size: 9px; color: var(--ink-1); text-transform: lowercase; }
        .tw-seg { display: flex; gap: 4px; }
        .tw-seg-wrap { flex-wrap: wrap; }
        .tw-seg-btn { flex: 1; background: transparent; border: 1px solid var(--line); color: var(--ink-1); padding: 6px 10px; font-size: 11px; cursor: pointer; font-family: inherit; text-transform: lowercase; border-radius: var(--r-pill); }
        .tw-seg-btn.on { border-color: var(--accent); color: var(--accent); background: var(--accent-soft); }
        .tw-seg-btn:hover { color: var(--accent); border-color: var(--accent-2); }
      `}</style>
    </div>
  );
}

Object.assign(window, { Nav, TweaksPanel });
