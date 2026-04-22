// Loading screen + custom cursor + reveal observer.
// Four distinct loader variants, ~1.5s total, curtain-up exit.

function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

function CustomCursor({ enabled }) {
  const ringRef = React.useRef(null);
  const dotRef = React.useRef(null);
  React.useEffect(() => {
    if (!enabled) { document.body.classList.remove('no-cursor'); return; }
    document.body.classList.add('no-cursor');
    const ring = ringRef.current, dot = dotRef.current;
    let rx = window.innerWidth/2, ry = window.innerHeight/2, tx = rx, ty = ry;
    const mm = (e) => { tx = e.clientX; ty = e.clientY; dot.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`; };
    const tick = () => { rx += (tx - rx) * 0.18; ry += (ty - ry) * 0.18; ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`; raf = requestAnimationFrame(tick); };
    let raf = requestAnimationFrame(tick);
    const over = (e) => { if (e.target.closest && e.target.closest('a, button, .btn, .proj-card, .xp-row, .constellation-node')) ring.classList.add('hover'); };
    const out  = (e) => { if (e.target.closest && e.target.closest('a, button, .btn, .proj-card, .xp-row, .constellation-node')) ring.classList.remove('hover'); };
    window.addEventListener('mousemove', mm);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('mousemove', mm); document.removeEventListener('mouseover', over); document.removeEventListener('mouseout', out); document.body.classList.remove('no-cursor'); };
  }, [enabled]);
  if (!enabled) return null;
  return (<>
    <div ref={ringRef} className="cursor-ring" />
    <div ref={dotRef}  className="cursor-dot" />
  </>);
}

// ---------- Shared scaffolding for variants ----------
// Lifecycle:
//   0–200ms: content fades/animates in
//   200–1200ms: bar fills 0→100%
//   1200–1500ms: hold + curtain-slide-up exit
function useLoaderLifecycle(onDone) {
  const [pct, setPct] = React.useState(0);
  const [gone, setGone] = React.useState(false);
  const [hide, setHide] = React.useState(false);

  React.useEffect(() => {
    const start = performance.now();
    const DURATION = 1100; // ms for the bar to fill
    const DELAY    = 200;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, Math.max(0, (t - start - DELAY) / DURATION));
      const eased = p < 1 ? 1 - Math.pow(1 - p, 3) : 1;
      setPct(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => {
        setGone(true);
        setTimeout(() => { setHide(true); onDone && onDone(); }, 700);
      }, 200);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  React.useEffect(() => {
    const skip = () => { setPct(100); setGone(true); setTimeout(() => { setHide(true); onDone && onDone(); }, 500); };
    const k = () => { if (!hide) skip(); };
    window.addEventListener('keydown', k);
    window.addEventListener('click', k);
    return () => { window.removeEventListener('keydown', k); window.removeEventListener('click', k); };
  }, [hide]);

  return { pct, gone, hide };
}

// ---------- Variant A: Big name reveal (mask wipe) ----------
function LoaderNameReveal({ pct, gone }) {
  const name = 'HAMID JAVED';
  return (
    <div className={"ldA " + (gone ? 'out' : '')}>
      <div className="ldA-stack">
        <div className="ldA-meta mono"><span>portfolio</span><span>2026</span></div>
        <h1 className="ldA-name display">
          {name.split('').map((ch, i) => (
            <span key={i} className="ldA-ch" style={{ animationDelay: (i * 40) + 'ms' }}>
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </h1>
        <div className="ldA-bar"><div className="ldA-fill" style={{ transform: `scaleX(${pct / 100})` }} /></div>
      </div>
      <style>{`
        .ldA { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; padding: 48px; }
        .ldA-stack { width: min(900px, 92vw); display: flex; flex-direction: column; gap: 28px; }
        .ldA-meta { display: flex; justify-content: space-between; font-size: 11px; color: var(--ink-2); letter-spacing: 0.15em; text-transform: uppercase; opacity: 0; animation: ldA-fade 0.4s forwards; }
        .ldA-name { font-size: clamp(48px, 11vw, 140px); line-height: 1; letter-spacing: -0.04em; margin: 0; color: #fff; font-weight: 900; display: flex; flex-wrap: wrap; }
        .ldA-ch { display: inline-block; transform: translateY(110%); animation: ldA-up 0.7s cubic-bezier(.2,.7,.2,1) forwards; }
        @keyframes ldA-up { to { transform: translateY(0); } }
        @keyframes ldA-fade { to { opacity: 1; } }
        .ldA-bar { height: 2px; background: var(--ink-3); position: relative; overflow: hidden; margin-top: 8px; }
        .ldA-fill { position: absolute; inset: 0; background: var(--accent); transform-origin: left; transform: scaleX(0); box-shadow: 0 0 12px var(--accent-glow); }
      `}</style>
    </div>
  );
}

// ---------- Variant B: Big counter (no %, but an animated fraction) ----------
function LoaderCounter({ pct, gone }) {
  return (
    <div className={"ldB " + (gone ? 'out' : '')}>
      <div className="ldB-top mono"><span className="ldB-dot" /> initializing hamid.sh</div>
      <div className="ldB-big display">{String(pct).padStart(3, '0')}</div>
      <div className="ldB-bar"><div className="ldB-fill" style={{ width: pct + '%' }} /></div>
      <div className="ldB-bottom mono">
        <span>engineer.portfolio</span>
        <span>{pct < 100 ? 'loading assets…' : 'ready.'}</span>
      </div>
      <style>{`
        .ldB { width: 100%; height: 100%; display: flex; flex-direction: column; align-items: stretch; justify-content: space-between; padding: 40px; }
        .ldB-top { display: inline-flex; align-items: center; gap: 10px; font-size: 11px; letter-spacing: 0.1em; color: var(--ink-1); text-transform: lowercase; }
        .ldB-dot { width: 8px; height: 8px; background: var(--accent); border-radius: 50%; box-shadow: 0 0 10px var(--accent-glow); animation: ldB-pulse 1s ease-in-out infinite; }
        @keyframes ldB-pulse { 50% { opacity: 0.3; } }
        .ldB-big { font-size: clamp(140px, 32vw, 420px); line-height: 0.85; margin: 0; color: #fff; letter-spacing: -0.06em; font-weight: 900; align-self: center; font-variant-numeric: tabular-nums; }
        .ldB-bar { height: 1px; background: var(--ink-3); position: relative; overflow: hidden; }
        .ldB-fill { position: absolute; inset: 0; width: 0%; background: var(--accent); box-shadow: 0 0 10px var(--accent-glow); }
        .ldB-bottom { display: flex; justify-content: space-between; font-size: 11px; color: var(--ink-2); letter-spacing: 0.05em; text-transform: lowercase; }
      `}</style>
    </div>
  );
}

// ---------- Variant C: Grid build (squares filling in) ----------
function LoaderGrid({ pct, gone }) {
  const rows = 6, cols = 10;
  const total = rows * cols;
  const filled = Math.round((pct / 100) * total);
  const cells = React.useMemo(() => {
    const order = Array.from({ length: total }, (_, i) => i);
    // shuffle deterministically
    for (let i = order.length - 1; i > 0; i--) {
      const j = ((i * 9301 + 49297) % 233280) % (i + 1);
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }, []);
  const rank = new Map(cells.map((pos, i) => [pos, i]));

  return (
    <div className={"ldC " + (gone ? 'out' : '')}>
      <div className="ldC-inner">
        <div className="ldC-label mono">hamid.sh — software engineer</div>
        <div className="ldC-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}>
          {Array.from({ length: total }, (_, i) => (
            <div key={i} className={"ldC-cell " + (rank.get(i) < filled ? 'on' : '')} />
          ))}
        </div>
        <div className="ldC-bottom">
          <div className="ldC-bar"><div className="ldC-fill" style={{ width: pct + '%' }} /></div>
        </div>
      </div>
      <style>{`
        .ldC { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; padding: 48px; }
        .ldC-inner { width: min(700px, 92vw); display: flex; flex-direction: column; gap: 20px; }
        .ldC-label { font-size: 11px; color: var(--ink-1); letter-spacing: 0.15em; text-transform: uppercase; }
        .ldC-grid { display: grid; gap: 6px; aspect-ratio: 10 / 6; }
        .ldC-cell { background: var(--bg-2); border: 1px solid transparent; transition: background 0.18s, border-color 0.18s, box-shadow 0.18s; }
        .ldC-cell.on { background: var(--accent); border-color: var(--accent); box-shadow: 0 0 12px var(--accent-glow); }
        .ldC-bar { height: 1px; background: var(--ink-3); position: relative; overflow: hidden; }
        .ldC-fill { position: absolute; inset: 0; width: 0%; background: var(--accent); box-shadow: 0 0 10px var(--accent-glow); }
      `}</style>
    </div>
  );
}

// ---------- Variant D: Line sweep (single line grows, unmasks big text) ----------
function LoaderLineSweep({ pct, gone }) {
  return (
    <div className={"ldD " + (gone ? 'out' : '')}>
      <div className="ldD-stage">
        <div className="ldD-overline mono">Loading Portfolio</div>
        <div className="ldD-title-wrap">
          <h1 className="ldD-title display">Hamid Javed</h1>
          <div className="ldD-role display">Software Engineer</div>
          <div className="ldD-mask" style={{ width: (100 - pct) + '%' }} />
          <div className="ldD-line" style={{ left: pct + '%' }} />
        </div>
        <div className="ldD-sub mono">
          <span>Portfolio — 2026</span>
          <span className="ldD-pct">{String(pct).padStart(3, '0')}</span>
        </div>
      </div>
      <style>{`
        .ldD { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; padding: 48px; }
        .ldD-stage { width: min(1000px, 92vw); display: flex; flex-direction: column; gap: 24px; }
        .ldD-overline { font-size: 11px; color: var(--accent); letter-spacing: 0.2em; text-transform: uppercase; }
        .ldD-title-wrap { position: relative; }
        .ldD-title { font-size: clamp(56px, 13vw, 180px); line-height: 0.95; margin: 0; color: #fff; letter-spacing: -0.045em; font-weight: 900; }
        .ldD-role { font-size: clamp(22px, 4.2vw, 56px); line-height: 1.1; color: var(--accent); letter-spacing: -0.02em; font-weight: 500; margin-top: 6px; }
        .ldD-mask { position: absolute; top: 0; right: 0; bottom: 0; background: var(--loader-bg); transition: width 0.08s linear; }
        .ldD-line { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--accent); box-shadow: 0 0 14px var(--accent-glow); transition: left 0.08s linear; }
        .ldD-sub { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; color: var(--ink-2); letter-spacing: 0.1em; text-transform: uppercase; }
        .ldD-pct { color: var(--accent); font-variant-numeric: tabular-nums; }
      `}</style>
    </div>
  );
}

function LoadingOverlay({ onDone, variant }) {
  const { pct, gone, hide } = useLoaderLifecycle(onDone);
  if (hide) return null;
  const v = variant || 'name';
  return (
    <div className={"loader-curtain " + (gone ? 'gone' : '')} style={{ '--loader-bg': '#060807' }}>
      {v === 'name'    && <LoaderNameReveal pct={pct} gone={gone} />}
      {v === 'counter' && <LoaderCounter   pct={pct} gone={gone} />}
      {v === 'grid'    && <LoaderGrid      pct={pct} gone={gone} />}
      {v === 'sweep'   && <LoaderLineSweep pct={pct} gone={gone} />}
      <div className="loader-skip mono">press any key or click to skip</div>
      <style>{`
        .loader-curtain { position: fixed; inset: 0; background: var(--loader-bg); z-index: 10000; overflow: hidden; transition: transform 0.7s cubic-bezier(.7,0,.25,1); will-change: transform; }
        .loader-curtain.gone { transform: translateY(-100%); }
        .loader-skip { position: fixed; bottom: 18px; left: 0; right: 0; text-align: center; font-size: 10px; color: var(--ink-3); letter-spacing: 0.15em; text-transform: uppercase; opacity: 0; animation: loader-skip-in 0.3s 0.9s forwards; }
        @keyframes loader-skip-in { to { opacity: 1; } }
      `}</style>
    </div>
  );
}

Object.assign(window, { useReveal, CustomCursor, LoadingOverlay });
