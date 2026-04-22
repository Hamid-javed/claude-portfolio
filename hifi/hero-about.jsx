// Hero + About sections.

function GlitchText({ text, className = '' }) {
  return (
    <span className={"glitch " + className} data-text={text} aria-label={text}>
      <span className="glitch-layer">{text}</span>
      <span className="glitch-layer gl-r" aria-hidden>{text}</span>
      <span className="glitch-layer gl-g" aria-hidden>{text}</span>
      <span className="glitch-layer gl-b" aria-hidden>{text}</span>
      <style>{`
        .glitch { position: relative; display: inline-block; }
        .glitch-layer { display: inline-block; }
        .glitch .gl-r, .glitch .gl-g, .glitch .gl-b { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: screen; }
        .glitch .gl-r { color: #ff2e6b; animation: gl-r 4.2s infinite steps(1); }
        .glitch .gl-g { color: var(--accent); animation: gl-g 4.2s infinite steps(1); }
        .glitch .gl-b { color: #4dc3ff; animation: gl-b 4.2s infinite steps(1); }
        body.no-anim .glitch .gl-r, body.no-anim .glitch .gl-g, body.no-anim .glitch .gl-b { animation: none; transform: none; }
        @keyframes gl-r { 0%,92%,100% { transform: translate(0,0); opacity: 0; } 93% { transform: translate(-2.5px, 1px); opacity: .75; } 95% { transform: translate(2px, -1.5px); opacity: .75; } 97% { transform: translate(-1px, 2px); opacity: .5; } }
        @keyframes gl-g { 0%,92%,100% { transform: translate(0,0); opacity: 0; } 93.5% { transform: translate(2px, -1px); opacity: .75; } 95.5% { transform: translate(-1px, 2px); opacity: .6; } 97.5% { transform: translate(1px, -1px); opacity: .5; } }
        @keyframes gl-b { 0%,92%,100% { transform: translate(0,0); opacity: 0; } 94% { transform: translate(-1.5px, -1px); opacity: .55; } 96% { transform: translate(1.5px, 1.5px); opacity: .6; } 98% { transform: translate(-2px, -1px); opacity: .5; } }
      `}</style>
    </span>
  );
}

function HeroBG({ variant = 'particles' }) {
  const canvasRef = React.useRef(null);
  React.useEffect(() => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext('2d');
    let w, h, dpr;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const accent = () => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#00ff88';

    // particles state
    const N = 80;
    const parts = Array.from({ length: N }).map(() => ({
      x: Math.random() * 1200, y: Math.random() * 800,
      vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.15,
      r: Math.random() * 1.4 + 0.4, a: Math.random() * 0.6 + 0.2,
    }));

    // code rain state
    const cols = 40;
    const drops = Array.from({ length: cols }).map(() => ({ y: Math.random() * -80, speed: 0.4 + Math.random() * 0.9, chars: [] }));
    const charset = '01{}()<>=/\\*+-abcdef0123';

    let mouseX = 0, mouseY = 0;
    const mm = (e) => { const r = c.getBoundingClientRect(); mouseX = e.clientX - r.left; mouseY = e.clientY - r.top; };
    c.parentElement.addEventListener('mousemove', mm);

    let raf, t = 0;
    const draw = () => {
      t++;
      ctx.clearRect(0, 0, w, h);
      const col = accent();

      if (variant === 'particles' || variant === 'grid') {
        // particles
        for (const p of parts) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
          // parallax toward mouse
          const dx = mouseX - p.x, dy = mouseY - p.y; const d = Math.hypot(dx, dy);
          if (d < 160) { p.x += dx * 0.002; p.y += dy * 0.002; }
          ctx.globalAlpha = p.a;
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        }
        // subtle connecting lines
        ctx.globalAlpha = 1;
        for (let i = 0; i < parts.length; i++) {
          for (let j = i + 1; j < parts.length; j++) {
            const p1 = parts[i], p2 = parts[j];
            const dx = p1.x - p2.x, dy = p1.y - p2.y; const d2 = dx*dx + dy*dy;
            if (d2 < 120 * 120) {
              ctx.strokeStyle = col;
              ctx.globalAlpha = (1 - d2 / (120 * 120)) * 0.08;
              ctx.lineWidth = 0.5;
              ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
            }
          }
        }
      }
      if (variant === 'code') {
        ctx.font = '12px JetBrains Mono, monospace';
        const cw = w / cols;
        for (let i = 0; i < cols; i++) {
          const d = drops[i];
          d.y += d.speed;
          for (let k = 0; k < 18; k++) {
            const yy = (d.y - k * 14);
            if (yy < 0 || yy > h) continue;
            ctx.globalAlpha = Math.max(0, 1 - k / 18) * 0.6;
            ctx.fillStyle = k === 0 ? '#e8ede9' : col;
            const ch = charset[(Math.floor(t / 4) + i * 3 + k) % charset.length];
            ctx.fillText(ch, i * cw, yy);
          }
          if (d.y - 18 * 14 > h) { d.y = Math.random() * -80; d.speed = 0.4 + Math.random() * 0.9; }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); c.parentElement.removeEventListener('mousemove', mm); };
  }, [variant]);
  return <canvas ref={canvasRef} className="hero-canvas" />;
}

function Hero({ bgVariant }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const mm = (e) => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      ref.current.style.setProperty('--px', x); ref.current.style.setProperty('--py', y);
    };
    window.addEventListener('mousemove', mm);
    return () => window.removeEventListener('mousemove', mm);
  }, []);
  return (
    <section id="home" data-screen-label="01 Hero" ref={ref} className="hero">
      <HeroBG variant={bgVariant} />
      <div className="wrap hero-wrap">
        <div className="hero-top mono reveal">
          <span className="mono muted">{'> whoami'}</span>
          <span className="hero-status"><span className="dot" /> open to work</span>
        </div>
        <h1 className="hero-name display reveal" data-delay="1">
          <GlitchText text={HAMID.name.split(' ')[0]} />
          <br />
          <span className="accent"><GlitchText text={HAMID.name.split(' ')[1]} /></span>
        </h1>
        <div className="hero-title mono reveal" data-delay="2">
          <span className="muted">role = </span>
          <span className="typewriter">"{HAMID.title}"</span>
        </div>
        <p className="hero-tag reveal" data-delay="3">{HAMID.tagline}</p>
        <div className="hero-ctas reveal" data-delay="4">
          <a className="btn filled" href="#contact">Contact <span className="arrow">→</span></a>
          <a className="btn" href="#" onClick={(e)=>e.preventDefault()}><span className="arrow">↓</span> Download CV</a>
        </div>
        <div className="hero-meta reveal" data-delay="5">
          <div><span className="muted">location </span>{HAMID.location}</div>
          <div><span className="muted">exp </span>{HAMID.years} years</div>
          <div><span className="muted">email </span><a href={`mailto:${HAMID.email}`}>{HAMID.email}</a></div>
        </div>
      </div>
      <div className="hero-scroll mono"><span>scroll</span><span className="hero-scroll-line"><span /></span></div>
      <style>{`
        .hero { min-height: 100vh; display: flex; align-items: center; padding: 140px 40px 100px; overflow: hidden; }
        .hero-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; opacity: 0.9; pointer-events: none; }
        .hero-wrap { z-index: 2; }
        .hero-top { display: flex; align-items: center; gap: 18px; margin-bottom: 28px; font-size: 12px; }
        .hero-top .muted { color: var(--ink-2); }
        .hero-status { display: inline-flex; align-items: center; gap: 8px; color: var(--accent); padding: 4px 12px; border: 1px solid var(--accent-2); background: var(--accent-soft); font-size: 11px; border-radius: var(--r-pill); }
        .hero-status .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent); animation: pulse 2s infinite; }
        @keyframes pulse { 50% { box-shadow: 0 0 14px var(--accent); } }
        .hero-name { font-size: clamp(72px, 12vw, 200px); line-height: 0.95; margin: 0 0 24px; transform: translate3d(calc(var(--px, 0) * -14px), calc(var(--py, 0) * -10px), 0); font-weight: 900; letter-spacing: -0.045em; }
        .hero-name .accent { color: var(--accent); font-style: normal; }
        .hero-title { font-size: clamp(18px, 2.2vw, 28px); margin-bottom: 28px; }
        .hero-title .typewriter { color: var(--accent); border-right: 2px solid var(--accent); padding-right: 3px; animation: type-blink 0.8s steps(2) infinite; }
        @keyframes type-blink { 50% { border-color: transparent; } }
        .hero-tag { font-family: var(--font-mono); font-size: 14px; color: var(--ink-1); max-width: 640px; line-height: 1.7; margin: 0 0 36px; }
        .hero-ctas { display: flex; gap: 14px; margin-bottom: 52px; flex-wrap: wrap; }
        .hero-meta { display: flex; gap: 36px; font-family: var(--font-mono); font-size: 11px; color: var(--ink); flex-wrap: wrap; }
        .hero-meta .muted { color: var(--ink-2); }
        .hero-meta a:hover { color: var(--accent); }
        .hero-scroll { position: absolute; bottom: 28px; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 10px; font-size: 10px; letter-spacing: 0.2em; color: var(--ink-2); z-index: 2; }
        .hero-scroll-line { display: block; width: 1px; height: 40px; background: var(--ink-3); position: relative; overflow: hidden; }
        .hero-scroll-line span { position: absolute; left: 0; top: -40px; width: 100%; height: 40px; background: var(--accent); animation: scroll-beam 2s infinite; }
        @keyframes scroll-beam { 0% { top: -40px; } 100% { top: 100%; } }
      `}</style>
    </section>
  );
}

function About() {
  return (
    <section id="about" data-screen-label="02 About" className="about">
      <div className="wrap">
        <div className="eyebrow reveal"><span className="num">02</span> <span>about</span></div>
        <h2 className="sec-title reveal" data-delay="1">
          Engineer who<br/>cares about the <span className="accent">craft</span>.
        </h2>
        <div className="about-grid">
          <div className="about-media reveal" data-delay="1">
            <div className="about-frame">
              <div className="about-avatar">
                <div className="av-scan" />
                <div className="av-grid" />
                <div className="av-topbar">
                  <span className="av-dot av-dot-r" />
                  <span className="av-dot av-dot-y" />
                  <span className="av-dot av-dot-g" />
                  <span className="av-topbar-label mono">~/hamid</span>
                </div>
                <div className="av-code mono">
                  <div className="av-line"><span className="av-n">01</span><span className="av-k">const</span> <span className="av-v">me</span> = {'{'}</div>
                  <div className="av-line"><span className="av-n">02</span>  name: <span className="av-s">'Hamid'</span>,</div>
                  <div className="av-line"><span className="av-n">03</span>  role: <span className="av-s">'Engineer'</span>,</div>
                  <div className="av-line"><span className="av-n">04</span>  loc:  <span className="av-s">'UK'</span>,</div>
                  <div className="av-line"><span className="av-n">05</span>  ship: <span className="av-b">true</span>,</div>
                  <div className="av-line"><span className="av-n">06</span>{'}'};<span className="av-caret" /></div>
                </div>
                <div className="av-mono">HJ</div>
                <svg className="av-ring" viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.35" strokeDasharray="2 3" />
                  <circle cx="50" cy="50" r="32" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
                </svg>
                <div className="av-status mono">
                  <span className="av-status-dot" /> <span>open to work · gmt+0</span>
                </div>
              </div>
              <div className="about-frame-corner tl" />
              <div className="about-frame-corner tr" />
              <div className="about-frame-corner bl" />
              <div className="about-frame-corner br" />
              <div className="about-frame-tag mono">./about.tsx</div>
            </div>
          </div>
          <div className="about-copy">
            <p className="about-bio reveal" data-delay="2">{HAMID.bio}</p>
            <div className="about-stats reveal" data-delay="3">
              <div className="about-stat"><div className="about-stat-n display">05<span className="accent">+</span></div><div className="about-stat-l mono">years shipping</div></div>
              <div className="about-stat"><div className="about-stat-n display">30<span className="accent">+</span></div><div className="about-stat-l mono">projects delivered</div></div>
              <div className="about-stat"><div className="about-stat-n display">04</div><div className="about-stat-l mono">companies</div></div>
              <div className="about-stat"><div className="about-stat-n display"><span className="accent">●</span></div><div className="about-stat-l mono">open to work</div></div>
            </div>
            <div className="about-meta mono reveal" data-delay="4">
              <div><span className="muted">based </span> {HAMID.location}</div>
              <div><span className="muted">timezone </span> GMT / UTC+0</div>
              <div><span className="muted">stack </span> TypeScript · Go · Postgres</div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .about-grid { display: grid; grid-template-columns: 360px 1fr; gap: 56px; align-items: start; }
        @media (max-width: 860px) { .about-grid { grid-template-columns: 1fr; gap: 36px; } }
        .about-media { position: sticky; top: 120px; }
        .about-frame { position: relative; padding: 14px; border: 1px solid var(--line); background: var(--bg-1); border-radius: var(--r-lg); }
        .about-avatar { aspect-ratio: 4/5; color: var(--accent); background:
          radial-gradient(120% 80% at 20% 0%, color-mix(in oklch, var(--accent) 12%, transparent) 0%, transparent 55%),
          linear-gradient(180deg, var(--bg-2), var(--bg));
          border: 1px solid var(--line); border-radius: var(--r-md); overflow: hidden; position: relative; }
        .av-grid { position: absolute; inset: 0; background-image:
          linear-gradient(var(--line) 1px, transparent 1px),
          linear-gradient(90deg, var(--line) 1px, transparent 1px);
          background-size: 22px 22px; opacity: 0.35; mask-image: radial-gradient(90% 90% at 50% 50%, #000 40%, transparent 85%); -webkit-mask-image: radial-gradient(90% 90% at 50% 50%, #000 40%, transparent 85%); }
        .av-scan { position: absolute; left: 0; right: 0; height: 40%; top: -40%;
          background: linear-gradient(180deg, transparent, color-mix(in oklch, var(--accent) 18%, transparent) 80%, transparent);
          animation: av-scan 4.5s linear infinite; pointer-events: none; }
        @keyframes av-scan { 0% { top: -40%; } 100% { top: 100%; } }
        .av-topbar { position: absolute; top: 14px; left: 14px; right: 14px; display: flex; align-items: center; gap: 6px; z-index: 2; }
        .av-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
        .av-dot-r { background: #ff5f56; opacity: 0.65; }
        .av-dot-y { background: #ffbd2e; opacity: 0.65; }
        .av-dot-g { background: var(--accent); opacity: 0.9; box-shadow: 0 0 8px var(--accent-glow); }
        .av-topbar-label { margin-left: auto; font-size: 10px; color: var(--ink-2); letter-spacing: 0.08em; }
        .av-code { position: absolute; top: 44px; left: 18px; right: 18px; font-size: 12px; line-height: 1.55; color: var(--ink-1); z-index: 2; }
        .av-line { display: flex; gap: 10px; align-items: baseline; white-space: pre; opacity: 0; transform: translateX(-6px); animation: av-line-in 0.4s ease-out forwards; }
        .av-line:nth-child(1) { animation-delay: 0.10s; }
        .av-line:nth-child(2) { animation-delay: 0.22s; }
        .av-line:nth-child(3) { animation-delay: 0.34s; }
        .av-line:nth-child(4) { animation-delay: 0.46s; }
        .av-line:nth-child(5) { animation-delay: 0.58s; }
        .av-line:nth-child(6) { animation-delay: 0.70s; }
        @keyframes av-line-in { to { opacity: 1; transform: none; } }
        .av-n { color: var(--ink-3); font-size: 10px; width: 16px; display: inline-block; text-align: right; }
        .av-k { color: var(--accent); }
        .av-v { color: #fff; }
        .av-s { color: var(--accent-1); }
        .av-b { color: var(--accent); }
        .av-caret { display: inline-block; width: 6px; height: 12px; background: var(--accent); margin-left: 4px; vertical-align: -1px; animation: av-blink 0.9s steps(2) infinite; }
        @keyframes av-blink { 50% { opacity: 0; } }
        .av-mono { position: absolute; bottom: 44px; right: 18px; font-family: var(--font-display); font-weight: 900; font-size: clamp(72px, 9vw, 130px); line-height: 0.85; color: transparent; -webkit-text-stroke: 1.5px var(--accent); letter-spacing: -0.05em; z-index: 1; opacity: 0.9; }
        .av-ring { position: absolute; bottom: 26px; right: 14px; width: 150px; height: 150px; color: var(--accent); z-index: 0; animation: av-spin 24s linear infinite; opacity: 0.55; }
        @keyframes av-spin { to { transform: rotate(360deg); } }
        .av-status { position: absolute; bottom: 14px; left: 14px; display: inline-flex; align-items: center; gap: 8px; font-size: 10px; color: var(--ink-1); letter-spacing: 0.05em; z-index: 2; padding: 5px 10px; background: var(--bg); border: 1px solid var(--line); border-radius: var(--r-pill); }
        .av-status-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent-glow); animation: av-pulse 1.4s ease-in-out infinite; }
        @keyframes av-pulse { 50% { opacity: 0.35; transform: scale(0.85); } }
        .about-frame-corner { position: absolute; width: 12px; height: 12px; border: 1.5px solid var(--accent); }
        .about-frame-corner.tl { top: -1px; left: -1px; border-right: none; border-bottom: none; }
        .about-frame-corner.tr { top: -1px; right: -1px; border-left: none; border-bottom: none; }
        .about-frame-corner.bl { bottom: -1px; left: -1px; border-right: none; border-top: none; }
        .about-frame-corner.br { bottom: -1px; right: -1px; border-left: none; border-top: none; }
        .about-frame-tag { position: absolute; bottom: -10px; right: 16px; font-size: 10px; padding: 3px 10px; background: var(--bg); color: var(--ink-2); border-radius: var(--r-pill); border: 1px solid var(--line); }
        .about-bio { font-family: var(--font-mono); font-size: 15px; line-height: 1.75; color: var(--ink-1); max-width: 560px; }
        .about-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin: 40px 0; padding: 24px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        @media (max-width: 640px) { .about-stats { grid-template-columns: repeat(2, 1fr); } }
        .about-stat-n { font-size: 32px; letter-spacing: -0.02em; }
        .about-stat-l { font-size: 10px; color: var(--ink-2); text-transform: uppercase; letter-spacing: 0.1em; margin-top: 4px; }
        .about-meta { display: flex; gap: 28px; flex-wrap: wrap; font-size: 12px; color: var(--ink-1); }
        .about-meta .muted { color: var(--ink-2); }
      `}</style>
    </section>
  );
}

Object.assign(window, { Hero, About, GlitchText, HeroBG });
