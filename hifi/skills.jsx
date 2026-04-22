// Skills — constellation graph. Nodes drift gently, hover highlights edges.

function SkillsConstellation() {
  const wrapRef = React.useRef(null);
  const [hover, setHover] = React.useState(null);
  const [size, setSize] = React.useState({ w: 1000, h: 560 });
  const [t, setT] = React.useState(0);

  React.useEffect(() => {
    const ro = new ResizeObserver(() => {
      if (!wrapRef.current) return;
      const r = wrapRef.current.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
    });
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    if (document.body.classList.contains('no-anim')) return;
    let raf, last = performance.now();
    const tick = (n) => { setT((n - last) / 1000); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const { w, h } = size;
  const pos = (n) => {
    const drift = Math.sin(t * 0.5 + n.x * 0.05) * 6 + Math.cos(t * 0.4 + n.y * 0.05) * 4;
    const drift2 = Math.cos(t * 0.45 + n.x * 0.04) * 5;
    return { cx: (n.x / 100) * w + drift, cy: (n.y / 100) * h + drift2 };
  };
  const byId = Object.fromEntries(CONSTELLATION.map(n => [n.id, n]));
  const isLit = (id) => !hover || hover === id || CONSTELLATION_EDGES.some(([a, b]) => (a === hover && b === id) || (b === hover && a === id));

  const groupColor = {
    fe: 'var(--accent)',
    be: 'oklch(0.78 0.22 calc(var(--hue) + 40))',
    do: 'oklch(0.78 0.22 calc(var(--hue) - 40))',
  };

  return (
    <section id="skills" data-screen-label="03 Skills" className="skills">
      <div className="wrap">
        <div className="eyebrow reveal"><span className="num">03</span> <span>skills</span></div>
        <div className="skills-head">
          <h2 className="sec-title reveal" data-delay="1">
            The <span className="accent">stack</span>,<br/>as a graph.
          </h2>
          <div className="skills-legend mono reveal" data-delay="2">
            <div><span className="lg-dot" style={{ background: 'var(--accent)' }} /> frontend</div>
            <div><span className="lg-dot" style={{ background: 'oklch(0.78 0.22 calc(var(--hue) + 40))' }} /> backend</div>
            <div><span className="lg-dot" style={{ background: 'oklch(0.78 0.22 calc(var(--hue) - 40))' }} /> devops</div>
          </div>
        </div>

        <div ref={wrapRef} className="constellation reveal" data-delay="2">
          <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
            {/* edges */}
            {CONSTELLATION_EDGES.map(([a, b], i) => {
              const pa = pos(byId[a]), pb = pos(byId[b]);
              const lit = !hover || hover === a || hover === b;
              return (
                <line key={i} x1={pa.cx} y1={pa.cy} x2={pb.cx} y2={pb.cy}
                  stroke={lit ? 'var(--accent)' : 'var(--ink-3)'}
                  strokeWidth={lit && hover ? 1.2 : 0.6}
                  strokeOpacity={lit ? (hover ? 0.7 : 0.25) : 0.12}
                  style={{ transition: 'stroke 0.25s, stroke-opacity 0.25s, stroke-width 0.25s' }} />
              );
            })}
            {/* nodes */}
            {CONSTELLATION.map((n) => {
              const { cx, cy } = pos(n);
              const lit = isLit(n.id);
              const col = groupColor[n.group];
              return (
                <g key={n.id} className="constellation-node"
                   onMouseEnter={() => setHover(n.id)} onMouseLeave={() => setHover(null)}
                   style={{ cursor: 'pointer', opacity: lit ? 1 : 0.3, transition: 'opacity 0.25s' }}>
                  <circle cx={cx} cy={cy} r={n.r + 6} fill={col} opacity={hover === n.id ? 0.2 : 0.06} />
                  <circle cx={cx} cy={cy} r={n.r} fill="var(--bg-1)" stroke={col} strokeWidth={hover === n.id ? 2 : 1.2} />
                  <text x={cx} y={cy + 4} textAnchor="middle" fontFamily="var(--font-display)"
                        fontSize={Math.max(11, n.r * 0.42)} fontWeight="700" fill="var(--ink)">
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="skills-lists reveal" data-delay="3">
          {Object.entries(SKILLS).map(([cat, items]) => (
            <div key={cat} className="skills-col">
              <div className="skills-col-head mono">
                <span className="num">{({frontend:'01',backend:'02',devops:'03',tools:'04'})[cat]}</span>
                <span className="label">{cat}</span>
                <span className="rule" />
              </div>
              <div className="skills-col-items">
                {items.map(s => <span key={s} className="skill-pill mono">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .skills-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; flex-wrap: wrap; margin-bottom: 40px; }
        .skills-head .sec-title { margin: 0; }
        .skills-legend { display: flex; gap: 20px; font-size: 11px; color: var(--ink-1); }
        .skills-legend div { display: inline-flex; align-items: center; gap: 8px; }
        .lg-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; }
        .constellation { aspect-ratio: 16/9; max-height: 560px; width: 100%; position: relative; background: transparent; border: 0; border-radius: var(--r-lg); overflow: hidden; }
        .skills-lists { display: grid; grid-template-columns: repeat(4, 1fr); gap: 36px; margin-top: 60px; }
        @media (max-width: 860px) { .skills-lists { grid-template-columns: repeat(2, 1fr); } }
        .skills-col-head { display: flex; align-items: center; gap: 10px; font-size: 11px; color: var(--ink-2); margin-bottom: 14px; text-transform: lowercase; }
        .skills-col-head .num { color: var(--accent); }
        .skills-col-head .label { color: var(--ink); letter-spacing: 0.05em; }
        .skills-col-head .rule { flex: 1; height: 1px; background: var(--line); }
        .skills-col-items { display: flex; flex-wrap: wrap; gap: 6px; }
        .skill-pill { padding: 5px 12px; border: 1px solid var(--line); font-size: 11px; color: var(--ink-1); background: var(--bg-1); transition: border-color 0.2s, color 0.2s; border-radius: var(--r-pill); }
        .skill-pill:hover { border-color: var(--accent); color: var(--accent); }
      `}</style>
    </section>
  );
}

Object.assign(window, { SkillsConstellation });
