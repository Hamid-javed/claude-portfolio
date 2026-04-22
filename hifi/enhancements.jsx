// Progressive enhancements — added on top of existing components.
// Scroll progress, magnetic buttons, tilt on cards, text-split reveal, marquee.

// ---------- Scroll progress bar ----------
function ScrollProgress() {
  const [p, setP] = React.useState(0);
  React.useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop || document.body.scrollTop;
      const height = h.scrollHeight - h.clientHeight;
      setP(height > 0 ? (scrolled / height) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="scroll-progress">
      <div className="scroll-progress-bar" style={{ width: p + '%' }} />
      <style>{`
        .scroll-progress { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 9998; background: transparent; pointer-events: none; }
        .scroll-progress-bar { height: 100%; background: linear-gradient(90deg, transparent, var(--accent) 20%, var(--accent)); box-shadow: 0 0 10px var(--accent-glow); transition: width 0.08s linear; }
        body.no-anim .scroll-progress { display: none; }
      `}</style>
    </div>
  );
}

// ---------- Magnetic buttons ----------
// Attaches listeners to every element matching .btn inside the page.
function MagneticButtons() {
  React.useEffect(() => {
    if (document.body.classList.contains('no-anim')) return;
    const strength = 0.35;
    const radius = 80;
    const handlers = new Map();
    const attach = (el) => {
      if (handlers.has(el)) return;
      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < r.width / 2 + radius) {
          el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
        } else {
          el.style.transform = '';
        }
      };
      const onLeave = () => { el.style.transform = ''; };
      document.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      handlers.set(el, { onMove, onLeave });
    };
    const scan = () => {
      document.querySelectorAll('.btn, .pd-back, .pd-close, .contact-email').forEach(attach);
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      handlers.forEach(({ onMove, onLeave }, el) => {
        document.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
        el.style.transform = '';
      });
    };
  }, []);
  return null;
}

// ---------- Card tilt on project cards ----------
function CardTilt() {
  React.useEffect(() => {
    if (document.body.classList.contains('no-anim')) return;
    const mm = window.matchMedia('(pointer: coarse)');
    if (mm.matches) return;
    const handlers = new Map();
    const max = 6; // degrees
    const attach = (el) => {
      if (handlers.has(el)) return;
      el.style.transformStyle = 'preserve-3d';
      el.style.transition = 'transform 0.25s cubic-bezier(.2,.7,.3,1)';
      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const rx = (0.5 - y) * max * 2;
        const ry = (x - 0.5) * max * 2;
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      };
      const onLeave = () => { el.style.transform = ''; };
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      handlers.set(el, { onMove, onLeave });
    };
    const scan = () => {
      document.querySelectorAll('.proj-card, .xp-card').forEach(attach);
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      handlers.forEach(({ onMove, onLeave }, el) => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
        el.style.transform = '';
        el.style.transition = '';
      });
    };
  }, []);
  return null;
}

// ---------- Marquee strip of tech ----------
function MarqueeStrip() {
  const items = [
    'TypeScript', 'React', 'Go', 'Postgres', 'Redis', 'Kubernetes',
    'Node.js', 'GraphQL', 'Next.js', 'Docker', 'AWS', 'Python',
    'Rust', 'Tailwind', 'tRPC', 'Terraform', 'gRPC', 'Prisma'
  ];
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((t, i) => (
          <span key={i} className="marquee-item mono">
            <span className="marquee-dot" /> {t}
          </span>
        ))}
      </div>
      <style>{`
        .marquee { position: relative; padding: 28px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); overflow: hidden; background: var(--bg); }
        .marquee::before, .marquee::after { content: ''; position: absolute; top: 0; bottom: 0; width: 120px; z-index: 2; pointer-events: none; }
        .marquee::before { left: 0; background: linear-gradient(90deg, var(--bg), transparent); }
        .marquee::after { right: 0; background: linear-gradient(-90deg, var(--bg), transparent); }
        .marquee-track { display: flex; gap: 48px; width: max-content; animation: marquee-scroll 42s linear infinite; }
        body.no-anim .marquee-track { animation: none; }
        @keyframes marquee-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-item { display: inline-flex; align-items: center; gap: 14px; font-size: 14px; color: var(--ink-1); white-space: nowrap; letter-spacing: 0.04em; }
        .marquee-item:hover { color: var(--accent); }
        .marquee-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); display: inline-block; box-shadow: 0 0 8px var(--accent-glow); }
      `}</style>
    </div>
  );
}

// ---------- Section number counter (animates on reveal) ----------
// Observes .eyebrow .num and on first visibility, increments from 0.
function SectionNumAnimator() {
  React.useEffect(() => {
    if (document.body.classList.contains('no-anim')) return;
    const seen = new WeakSet();
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        if (seen.has(el)) return;
        seen.add(el);
        const target = parseInt(el.textContent, 10);
        if (isNaN(target)) return;
        const dur = 650;
        const t0 = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = String(Math.floor(eased * target)).padStart(2, '0');
          if (t < 1) requestAnimationFrame(tick);
          else el.textContent = String(target).padStart(2, '0');
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.eyebrow .num').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

// ---------- Spotlight follows cursor on dark sections ----------
function CursorSpotlight() {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (document.body.classList.contains('no-anim')) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e) => {
      el.style.setProperty('--mx', e.clientX + 'px');
      el.style.setProperty('--my', e.clientY + 'px');
    };
    document.addEventListener('mousemove', onMove);
    return () => document.removeEventListener('mousemove', onMove);
  }, []);
  return (
    <div ref={ref} className="spotlight" aria-hidden="true">
      <style>{`
        .spotlight { position: fixed; inset: 0; pointer-events: none; z-index: 1; background:
          radial-gradient(240px 240px at var(--mx, -999px) var(--my, -999px),
            color-mix(in oklch, var(--accent) 10%, transparent), transparent 70%);
          mix-blend-mode: screen; opacity: 0.55; transition: opacity 0.3s; }
        body.no-anim .spotlight { display: none; }
      `}</style>
    </div>
  );
}

Object.assign(window, { ScrollProgress, MagneticButtons, CardTilt, MarqueeStrip, SectionNumAnimator, CursorSpotlight });
