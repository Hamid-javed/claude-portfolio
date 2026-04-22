// Experience (timeline + side-panel detail) + Contact/footer.

function ExperiencePanel({ xp, onClose }) {
  React.useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [onClose]);
  if (!xp) return null;
  return (
    <div className="xp-backdrop" onClick={onClose}>
      <div className="xp-panel" onClick={(e) => e.stopPropagation()}>
        <button className="xp-close mono" onClick={onClose}>close <span>×</span></button>
        <div className="xp-eyebrow mono"><span className="num">{xp.period}</span></div>
        <h3 className="xp-role display">{xp.role}</h3>
        <div className="xp-sub mono">@ {xp.company} · {xp.location} · {xp.type}</div>
        <p className="xp-summary">{xp.summary}</p>
        <div className="xp-sectitle mono">responsibilities</div>
        <ul className="xp-bullets">
          {xp.bullets.map((b, i) => <li key={i}><span className="xp-dot">▸</span> {b}</li>)}
        </ul>
        <div className="xp-sectitle mono">stack</div>
        <div className="xp-stack">{xp.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
        <div className="xp-sectitle mono">links</div>
        <div className="xp-links">{xp.links.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="xp-link">{l} <span>↗</span></a>)}</div>
      </div>
      <style>{`
        .xp-backdrop { position: fixed; inset: 0; background: rgba(6,8,7,0.7); backdrop-filter: blur(4px); z-index: 150; animation: xp-fade 0.3s; }
        @keyframes xp-fade { from { opacity: 0; } to { opacity: 1; } }
        .xp-panel { position: fixed; top: 0; right: 0; bottom: 0; width: min(560px, 100vw); background: var(--bg-1); border-left: 1px solid var(--line); padding: 64px 40px 40px; overflow: auto; animation: xp-slide 0.4s cubic-bezier(.2,.7,.3,1); border-top-left-radius: var(--r-xl); border-bottom-left-radius: var(--r-xl); }
        @keyframes xp-slide { from { transform: translateX(100%); } to { transform: none; } }
        .xp-close { position: absolute; top: 20px; right: 24px; background: transparent; border: 1px solid var(--line); color: var(--ink-1); padding: 6px 14px; font-size: 11px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; border-radius: var(--r-pill); }
        .xp-close:hover { border-color: var(--accent); color: var(--accent); }
        .xp-eyebrow { font-size: 10px; color: var(--ink-2); letter-spacing: 0.15em; margin-bottom: 8px; }
        .xp-eyebrow .num { color: var(--accent); text-transform: uppercase; }
        .xp-role { font-size: 44px; margin: 0 0 6px; letter-spacing: -0.015em; font-style: italic; font-weight: 400; }
        .xp-sub { font-size: 12px; color: var(--ink-1); margin-bottom: 22px; }
        .xp-summary { font-family: var(--font-mono); font-size: 13px; line-height: 1.7; color: var(--ink-1); margin: 0 0 30px; padding-bottom: 24px; border-bottom: 1px solid var(--line); }
        .xp-sectitle { font-size: 10px; color: var(--ink-2); text-transform: uppercase; letter-spacing: 0.15em; margin: 24px 0 12px; }
        .xp-sectitle::before { content: '// '; color: var(--accent); }
        .xp-bullets { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
        .xp-bullets li { font-family: var(--font-mono); font-size: 12.5px; color: var(--ink-1); display: flex; gap: 10px; line-height: 1.6; }
        .xp-dot { color: var(--accent); }
        .xp-stack { display: flex; gap: 6px; flex-wrap: wrap; }
        .xp-links { display: flex; gap: 10px; flex-wrap: wrap; }
        .xp-link { font-family: var(--font-mono); font-size: 12px; color: var(--ink); border: 1px solid var(--line); padding: 6px 14px; transition: border-color 0.2s, color 0.2s; border-radius: var(--r-pill); }
        .xp-link:hover { border-color: var(--accent); color: var(--accent); }
      `}</style>
    </div>
  );
}

function Experience() {
  const [open, setOpen] = React.useState(null);
  return (
    <section id="xp" data-screen-label="05 Experience" className="xp">
      <div className="wrap">
        <div className="eyebrow reveal"><span className="num">05</span> <span>experience</span></div>
        <h2 className="sec-title reveal" data-delay="1">
          Where I've<br/><span className="accent">worked</span>.
        </h2>
        <div className="xp-timeline">
          <div className="xp-spine" />
          {EXPERIENCE.map((x, i) => (
            <div key={x.id} className="xp-row reveal" data-delay={(i % 3) + 1} onClick={() => setOpen(x)}>
              <div className="xp-node">
                <div className={"xp-node-dot " + (i === 0 ? 'active' : '')} />
              </div>
              <div className="xp-body">
                <div className="xp-period mono">{x.period}</div>
                <div className="xp-title-row">
                  <h3 className="xp-title display">{x.role}</h3>
                  <span className="xp-at mono">@ {x.company}</span>
                </div>
                <div className="xp-place mono">{x.location} · {x.type}</div>
                <p className="xp-summary-line">{x.summary}</p>
                <div className="xp-foot">
                  <div className="xp-stack-line">
                    {x.stack.slice(0, 4).map(s => <span key={s} className="chip">{s}</span>)}
                    {x.stack.length > 4 && <span className="chip muted-chip">+{x.stack.length - 4}</span>}
                  </div>
                  <div className="xp-more mono">details <span>→</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {open && <ExperiencePanel xp={open} onClose={() => setOpen(null)} />}
      <style>{`
        .xp-timeline { position: relative; padding-left: 40px; }
        .xp-spine { position: absolute; left: 8px; top: 10px; bottom: 10px; width: 1px; background: linear-gradient(180deg, var(--accent), var(--line) 30%, var(--line)); }
        .xp-row { position: relative; padding: 26px 30px; border: 1px solid var(--line); background: var(--bg-1); margin-bottom: 18px; cursor: pointer; transition: border-color 0.25s, transform 0.25s; border-radius: var(--r-lg); }
        .xp-row:hover { border-color: var(--accent-2); transform: translateX(4px); }
        .xp-row:hover .xp-node-dot { background: var(--accent); box-shadow: 0 0 12px var(--accent); }
        .xp-node { position: absolute; left: -40px; top: 28px; width: 18px; display: flex; justify-content: center; }
        .xp-node-dot { width: 11px; height: 11px; border-radius: 50%; background: var(--bg-1); border: 1.5px solid var(--accent); transition: background 0.2s, box-shadow 0.2s; }
        .xp-node-dot.active { background: var(--accent); box-shadow: 0 0 12px var(--accent); }
        .xp-period { font-size: 11px; color: var(--accent); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px; }
        .xp-title-row { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; }
        .xp-title { font-size: 34px; margin: 0; letter-spacing: -0.015em; font-style: italic; font-weight: 400; }
        .xp-at { font-size: 13px; color: var(--ink-1); }
        .xp-place { font-size: 10px; color: var(--ink-2); margin-top: 4px; letter-spacing: 0.05em; }
        .xp-summary-line { font-family: var(--font-mono); font-size: 13px; line-height: 1.6; color: var(--ink-1); margin: 14px 0 16px; max-width: 640px; }
        .xp-foot { display: flex; justify-content: space-between; align-items: center; gap: 20px; flex-wrap: wrap; }
        .xp-stack-line { display: flex; gap: 5px; flex-wrap: wrap; }
        .xp-more { font-size: 11px; color: var(--ink-2); transition: color 0.2s; }
        .xp-row:hover .xp-more { color: var(--accent); }
      `}</style>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" data-screen-label="06 Contact" className="contact">
      <div className="wrap contact-wrap">
        <div className="eyebrow reveal"><span className="num">06</span> <span>contact</span></div>
        <h2 className="contact-title display reveal" data-delay="1">
          Let's build<br/>something <span className="accent wavy">together</span>.
        </h2>
        <a href={`mailto:${HAMID.email}`} className="contact-email display reveal" data-delay="2">
          <span>{HAMID.email}</span>
          <span className="contact-arrow">↗</span>
        </a>
        <p className="contact-sub reveal" data-delay="3">
          Currently <span className="accent">● open to work</span> — senior full-stack roles, contract or permanent. Usually reply within a day.
        </p>
        <div className="contact-socials reveal" data-delay="4">
          {HAMID.socials.map(s => (
            <a key={s.k} href={s.h} target="_blank" rel="noreferrer" className="contact-social">
              <span className="mono">↗ {s.label.toLowerCase()}</span>
            </a>
          ))}
        </div>
      </div>
      <footer className="footer">
        <div className="mono">© 2026 Hamid Javed</div>
        <div className="mono">built with <span className="accent">♥</span> · v1.0.0 · last updated Apr 2026</div>
        <div className="mono">{HAMID.location}</div>
      </footer>
      <style>{`
        .contact { padding: 160px 40px 80px; text-align: center; }
        .contact-wrap { display: flex; flex-direction: column; align-items: center; max-width: 900px; }
        .contact .eyebrow { justify-content: center; }
        .contact-title { font-size: clamp(56px, 8vw, 128px); margin: 0 0 56px; line-height: 1.02; letter-spacing: -0.02em; font-weight: 400; }
        .contact-title .wavy { position: relative; display: inline-block; }
        .contact-title .wavy::after { content: ''; position: absolute; left: 0; right: 0; bottom: -8px; height: 8px; background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 8'><path d='M0 4 Q 5 0 10 4 T 20 4 T 30 4 T 40 4' fill='none' stroke='%2300ff88' stroke-width='1.5'/></svg>") repeat-x; animation: wave 2s linear infinite; }
        body.no-anim .contact-title .wavy::after { animation: none; }
        @keyframes wave { to { background-position-x: 40px; } }
        .contact-email { display: inline-flex; align-items: center; gap: 16px; font-size: clamp(26px, 3.4vw, 44px); letter-spacing: -0.015em; padding-bottom: 10px; border-bottom: 1.5px solid var(--ink-3); transition: border-color 0.25s, color 0.25s; font-style: italic; font-weight: 400; }
        .contact-email:hover { border-color: var(--accent); color: var(--accent); }
        .contact-arrow { display: inline-block; transition: transform 0.25s; font-size: 0.9em; }
        .contact-email:hover .contact-arrow { transform: translate(4px, -4px); }
        .contact-sub { font-family: var(--font-mono); font-size: 14px; color: var(--ink-1); margin: 40px 0; max-width: 560px; line-height: 1.7; }
        .contact-sub .accent { color: var(--accent); }
        .contact-socials { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
        .contact-social { padding: 10px 20px; border: 1px solid var(--line); font-size: 12px; color: var(--ink-1); transition: border-color 0.25s, color 0.25s, transform 0.25s; border-radius: var(--r-pill); }
        .contact-social:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }
      `}</style>
    </section>
  );
}

Object.assign(window, { Experience, Contact });
