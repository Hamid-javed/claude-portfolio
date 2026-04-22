// Projects + full-screen takeover modal.

function ProjectCard({ p, i, onOpen }) {
  return (
    <div className="proj-card reveal" data-delay={(i % 3) + 1} onClick={() => onOpen(p)}>
      <div className="proj-thumb">
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
          <defs>
            <pattern id={`grid-${p.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.15" />
            </pattern>
          </defs>
          <rect width="400" height="260" fill="var(--bg-2)" />
          <rect width="400" height="260" fill={`url(#grid-${p.id})`} color="var(--accent)" />
          <rect x="30" y="30" width="120" height="10" fill="var(--ink-3)" />
          <rect x="30" y="50" width="80" height="6" fill="var(--ink-3)" />
          <rect x="30" y="80" width="340" height="60" fill="var(--bg-1)" stroke="var(--line)" />
          <rect x="40" y="95" width="60" height="8" fill="var(--accent)" opacity="0.8" />
          <rect x="40" y="110" width="180" height="4" fill="var(--ink-3)" />
          <rect x="40" y="120" width="140" height="4" fill="var(--ink-3)" />
          <rect x="30" y="160" width="100" height="70" fill="var(--bg-1)" stroke="var(--line)" />
          <rect x="140" y="160" width="100" height="70" fill="var(--bg-1)" stroke="var(--line)" />
          <rect x="250" y="160" width="120" height="70" fill="var(--bg-1)" stroke="var(--accent)" />
          <circle cx="310" cy="195" r="16" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
        </svg>
        <div className="proj-year mono">{p.year}</div>
        <div className="proj-overlay">
          <div className="proj-overlay-btn mono">view case study <span>→</span></div>
        </div>
      </div>
      <div className="proj-body">
        <div className="proj-head">
          <h3 className="proj-name display">{p.name}</h3>
          <span className="proj-role mono">{p.role}</span>
        </div>
        <p className="proj-tag">{p.tagline}</p>
        <div className="proj-stack">
          {p.stack.slice(0, 4).map(s => <span key={s} className="chip">{s}</span>)}
          {p.stack.length > 4 && <span className="chip muted-chip">+{p.stack.length - 4}</span>}
        </div>
      </div>
      <style>{`
        .proj-card { cursor: pointer; display: flex; flex-direction: column; border: 1px solid var(--line); background: var(--bg-1); transition: border-color 0.25s, transform 0.3s; position: relative; border-radius: var(--r-lg); overflow: hidden; }
        .proj-card:hover { border-color: var(--accent-2); transform: translateY(-4px); }
        .proj-thumb { position: relative; aspect-ratio: 400/260; overflow: hidden; color: var(--accent); }
        .proj-year { position: absolute; top: 12px; right: 12px; font-size: 10px; color: var(--ink-2); background: var(--bg); padding: 3px 10px; border: 1px solid var(--line); border-radius: var(--r-pill); }
        .proj-overlay { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: linear-gradient(180deg, transparent 0%, rgba(10,13,12,0.85) 100%); opacity: 0; transition: opacity 0.3s; }
        .proj-card:hover .proj-overlay { opacity: 1; }
        .proj-overlay-btn { color: var(--accent); border: 1px solid var(--accent); padding: 8px 16px; font-size: 11px; transition: transform 0.3s; transform: translateY(8px); display: inline-flex; gap: 8px; border-radius: var(--r-pill); }
        .proj-card:hover .proj-overlay-btn { transform: none; }
        .proj-body { padding: 20px; border-top: 1px solid var(--line); flex: 1; display: flex; flex-direction: column; gap: 12px; }
        .proj-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
        .proj-name { font-size: 28px; margin: 0; font-weight: 700; letter-spacing: -0.025em; }
        .proj-role { font-size: 10px; color: var(--ink-2); white-space: nowrap; }
        .proj-tag { font-family: var(--font-mono); font-size: 12px; color: var(--ink-1); line-height: 1.55; margin: 0; }
        .proj-stack { display: flex; gap: 5px; flex-wrap: wrap; }
        .muted-chip { color: var(--ink-2); }
      `}</style>
    </div>
  );
}

function ProjectDetail({ p, onClose }) {
  const [closing, setClosing] = React.useState(false);
  const pinned = React.useRef(p);
  if (p) pinned.current = p;

  const triggerClose = React.useCallback(() => {
    setClosing(true);
    setTimeout(() => { onClose(); setClosing(false); }, 420);
  }, [onClose]);

  React.useEffect(() => {
    if (!p) return;
    const k = (e) => { if (e.key === 'Escape') triggerClose(); };
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [p, triggerClose]);

  if (!p && !closing) return null;
  const active = p || pinned.current;
  return (
    <div className={"pd-overlay " + (closing ? 'pd-closing' : 'pd-opening')}>
      <div className="pd-backdrop" onClick={triggerClose} />
      <div className="pd-panel">
        <div className="pd-topbar">
          <button className="pd-back mono" onClick={triggerClose}>
            <span className="pd-back-arrow">←</span> back to work
          </button>
          <div className="pd-breadcrumb mono">
            <span className="pd-crumb-dim">work</span>
            <span className="pd-crumb-sep">/</span>
            <span className="pd-crumb-active">{active.name.toLowerCase().replace(/\s+/g, '-')}</span>
          </div>
          <button className="pd-close mono" onClick={triggerClose}>close <span>×</span></button>
        </div>
        <div className="pd-inner">
        <div className="pd-head">
          <div className="pd-eyebrow mono"><span className="num">project</span> · {active.year} · {active.role}</div>
          <h2 className="pd-title display">{active.name}</h2>
          <p className="pd-tag">{active.tagline}</p>
          <div className="pd-actions">
            <a href={active.live} target="_blank" rel="noreferrer" className="btn filled">live site <span className="arrow">↗</span></a>
            <a href={active.repo} target="_blank" rel="noreferrer" className="btn">github <span className="arrow">↗</span></a>
          </div>
        </div>
        <div className="pd-hero">
          <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
            <rect width="800" height="400" fill="var(--bg-2)" />
            <rect width="800" height="32" fill="var(--bg-1)" />
            <circle cx="18" cy="16" r="4" fill="#ff5f57" />
            <circle cx="34" cy="16" r="4" fill="#febc2e" />
            <circle cx="50" cy="16" r="4" fill="#28c840" />
            <rect x="60" y="60" width="300" height="20" fill="var(--accent)" opacity="0.5" />
            <rect x="60" y="95" width="460" height="8" fill="var(--ink-3)" />
            <rect x="60" y="110" width="380" height="8" fill="var(--ink-3)" />
            <rect x="60" y="150" width="220" height="200" fill="var(--bg-1)" stroke="var(--accent)" />
            <rect x="300" y="150" width="220" height="95" fill="var(--bg-1)" stroke="var(--line)" />
            <rect x="300" y="255" width="220" height="95" fill="var(--bg-1)" stroke="var(--line)" />
            <rect x="540" y="150" width="200" height="200" fill="var(--bg-1)" stroke="var(--line)" />
            <circle cx="640" cy="250" r="60" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.6" />
            <circle cx="640" cy="250" r="40" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.4" />
            <text x="170" y="260" fontFamily="JetBrains Mono" fontSize="11" fill="var(--ink-2)" textAnchor="middle">screenshot placeholder</text>
          </svg>
        </div>
        <div className="pd-grid">
          <div>
            <div className="pd-sectitle mono">overview</div>
            <p className="pd-desc">{active.desc}</p>
            <div className="pd-sectitle mono" style={{ marginTop: 36 }}>what I built</div>
            <ul className="pd-bullets">
              {active.bullets.map((b, i) => <li key={i}><span className="pd-bullet-dot">▸</span> {b}</li>)}
            </ul>
          </div>
          <aside>
            <div className="pd-sectitle mono">stack</div>
            <div className="pd-stack">{active.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
            <div className="pd-sectitle mono" style={{ marginTop: 32 }}>metrics</div>
            <div className="pd-metrics">
              {active.metrics.map(([v, l], i) => (
                <div key={i} className="pd-metric">
                  <div className="pd-metric-v display">{v}</div>
                  <div className="pd-metric-l mono">{l}</div>
                </div>
              ))}
            </div>
          </aside>
        </div>
        <div className="pd-gallery">
          {[1,2,3].map(i => (
            <div key={i} className="pd-thumb">
              <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
                <rect width="400" height="240" fill="var(--bg-2)" />
                <pattern id={`pg${active.id}-${i}`} width="14" height="14" patternUnits="userSpaceOnUse">
                  <path d="M14 0H0V14" fill="none" stroke="var(--accent)" strokeWidth="0.3" opacity="0.25" />
                </pattern>
                <rect width="400" height="240" fill={`url(#pg${active.id}-${i})`} />
                <text x="200" y="128" fontFamily="JetBrains Mono" fontSize="11" fill="var(--ink-2)" textAnchor="middle">shot {i}</text>
              </svg>
            </div>
          ))}
        </div>
      </div>
      </div>
      <style>{`
        .pd-overlay { position: fixed; inset: 0; z-index: 9500; pointer-events: none; }
        .pd-overlay > * { pointer-events: auto; }
        .pd-backdrop { position: absolute; inset: 0; background: rgba(0,0,0,0.55); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); opacity: 0; animation: pd-fade 0.4s ease-out forwards; }
        .pd-closing .pd-backdrop { animation: pd-fade-out 0.4s ease-in forwards; }
        @keyframes pd-fade { to { opacity: 1; } }
        @keyframes pd-fade-out { from { opacity: 1; } to { opacity: 0; } }
        .pd-panel { position: absolute; top: 0; right: 0; bottom: 0; width: min(1100px, 96vw); background: var(--bg); border-left: 1px solid var(--line); box-shadow: -40px 0 80px rgba(0,0,0,0.5); overflow-y: auto; overflow-x: hidden; transform: translateX(100%); animation: pd-slide-in 0.5s cubic-bezier(.22,.9,.3,1) forwards; }
        .pd-closing .pd-panel { animation: pd-slide-out 0.42s cubic-bezier(.55,.05,.65,.2) forwards; }
        @keyframes pd-slide-in { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes pd-slide-out { from { transform: translateX(0); } to { transform: translateX(100%); } }
        .pd-topbar { position: sticky; top: 0; z-index: 10; display: flex; align-items: center; gap: 16px; padding: 18px 32px; background: color-mix(in oklch, var(--bg) 92%, transparent); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-bottom: 1px solid var(--line); }
        .pd-back { background: transparent; border: 1px solid var(--line); color: var(--ink-1); padding: 9px 16px 9px 14px; font-size: 11px; cursor: pointer; display: inline-flex; align-items: center; gap: 10px; border-radius: var(--r-pill); transition: border-color 0.2s, color 0.2s, background 0.2s, gap 0.2s; text-transform: uppercase; letter-spacing: 0.08em; }
        .pd-back:hover { border-color: var(--accent); color: var(--accent); background: color-mix(in oklch, var(--accent) 6%, transparent); gap: 14px; }
        .pd-back-arrow { font-size: 14px; line-height: 1; transition: transform 0.2s; }
        .pd-back:hover .pd-back-arrow { transform: translateX(-3px); }
        .pd-breadcrumb { font-size: 11px; letter-spacing: 0.05em; display: inline-flex; align-items: center; gap: 8px; }
        .pd-crumb-dim { color: var(--ink-3); }
        .pd-crumb-sep { color: var(--ink-3); }
        .pd-crumb-active { color: var(--accent); }
        @media (max-width: 640px) { .pd-breadcrumb { display: none; } }
        .pd-close { background: transparent; border: 1px solid var(--line); color: var(--ink-2); padding: 8px 14px; font-size: 11px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: border-color 0.2s, color 0.2s; border-radius: var(--r-pill); margin-left: auto; text-transform: uppercase; letter-spacing: 0.08em; }
        .pd-close:hover { border-color: var(--accent); color: var(--accent); }
        .pd-close span { font-size: 15px; line-height: 1; }
        .pd-title { font-style: normal; font-weight: 700; }
        .pd-inner { max-width: 1100px; margin: 0 auto; padding: 56px 40px 120px; position: relative; }
        @media (max-width: 720px) { .pd-inner { padding: 40px 20px 80px; } }
        .pd-head { margin-bottom: 40px; }
        .pd-head, .pd-hero, .pd-grid, .pd-gallery { opacity: 0; transform: translateY(18px); animation: pd-rise 0.55s cubic-bezier(.22,.9,.3,1) forwards; }
        .pd-head { animation-delay: 0.22s; }
        .pd-hero { animation-delay: 0.32s; }
        .pd-grid { animation-delay: 0.42s; }
        .pd-gallery { animation-delay: 0.52s; }
        .pd-closing .pd-head, .pd-closing .pd-hero, .pd-closing .pd-grid, .pd-closing .pd-gallery { animation: none; opacity: 1; transform: none; }
        @keyframes pd-rise { to { opacity: 1; transform: none; } }
        .pd-eyebrow { font-size: 11px; color: var(--ink-2); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 16px; }
        .pd-eyebrow .num { color: var(--accent); }
        .pd-title { font-size: clamp(44px, 6vw, 88px); margin: 0 0 16px; line-height: 0.98; letter-spacing: -0.025em; }
        .pd-tag { font-family: var(--font-mono); font-size: 16px; color: var(--ink-1); max-width: 680px; margin: 0 0 28px; line-height: 1.6; }
        .pd-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .pd-hero { border: 1px solid var(--line); margin-bottom: 48px; border-radius: var(--r-lg); overflow: hidden; }
        .pd-grid { display: grid; grid-template-columns: 1.6fr 1fr; gap: 56px; margin-bottom: 48px; }
        @media (max-width: 820px) { .pd-grid { grid-template-columns: 1fr; gap: 36px; } }
        .pd-sectitle { font-size: 10px; color: var(--ink-2); text-transform: uppercase; letter-spacing: 0.15em; margin-bottom: 14px; }
        .pd-sectitle::before { content: '// '; color: var(--accent); }
        .pd-desc { font-family: var(--font-mono); font-size: 14px; line-height: 1.75; color: var(--ink-1); margin: 0; }
        .pd-bullets { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
        .pd-bullets li { font-family: var(--font-mono); font-size: 13px; color: var(--ink-1); line-height: 1.6; display: flex; gap: 10px; }
        .pd-bullet-dot { color: var(--accent); }
        .pd-stack { display: flex; gap: 6px; flex-wrap: wrap; }
        .pd-metrics { display: grid; grid-template-columns: 1fr; gap: 14px; }
        .pd-metric { border: 1px solid var(--line); padding: 16px; background: var(--bg-1); border-radius: var(--r-md); }
        .pd-metric-v { font-size: 30px; color: var(--accent); letter-spacing: -0.02em; }
        .pd-metric-l { font-size: 10px; color: var(--ink-2); text-transform: uppercase; letter-spacing: 0.08em; margin-top: 4px; }
        .pd-gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        @media (max-width: 720px) { .pd-gallery { grid-template-columns: 1fr; } }
        .pd-thumb { border: 1px solid var(--line); aspect-ratio: 400/240; border-radius: var(--r-md); overflow: hidden; }
      `}</style>
    </div>
  );
}

function Projects() {
  const [open, setOpen] = React.useState(null);
  return (
    <section id="work" data-screen-label="04 Projects" className="projects">
      <div className="wrap">
        <div className="proj-head-row">
          <div>
            <div className="eyebrow reveal"><span className="num">04</span> <span>selected work</span></div>
            <h2 className="sec-title reveal" data-delay="1">
              Things I've<br/><span className="accent">shipped</span>.
            </h2>
          </div>
          <div className="proj-count mono reveal" data-delay="2">
            <div className="proj-count-n display">{String(PROJECTS.length).padStart(2,'0')}</div>
            <div className="proj-count-l">projects<br/>featured</div>
          </div>
        </div>
        <div className="proj-grid">
          {PROJECTS.map((p, i) => <ProjectCard key={p.id} p={p} i={i} onOpen={setOpen} />)}
        </div>
      </div>
      {open && <ProjectDetail p={open} onClose={() => setOpen(null)} />}
      <style>{`
        .proj-head-row { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; flex-wrap: wrap; margin-bottom: 48px; }
        .proj-head-row .sec-title { margin: 0; }
        .proj-count { display: flex; align-items: center; gap: 16px; border: 1px solid var(--line); padding: 16px 22px; background: var(--bg-1); border-radius: var(--r-lg); }
        .proj-count-n { font-size: 40px; color: var(--accent); letter-spacing: -0.02em; }
        .proj-count-l { font-size: 10px; color: var(--ink-2); text-transform: uppercase; letter-spacing: 0.1em; }
        .proj-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        @media (max-width: 980px) { .proj-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .proj-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

Object.assign(window, { Projects });
