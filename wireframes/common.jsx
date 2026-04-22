// Shared wireframe primitives — sketchy, low-fi vibe, black/white with
// occasional green accent to hint at the final aesthetic.

const INK = '#1a1a1a';
const PAPER = '#fafaf7';
const MUTED = '#8a8a85';
const ACCENT = '#00c46a';          // hinting at the electric-green brand
const ACCENT_SOFT = 'rgba(0,196,106,0.14)';

const SKETCH_FONT = '"Kalam", "Caveat", "Comic Sans MS", cursive';
const HAND_FONT = '"Architects Daughter", "Kalam", cursive';
const MONO = '"JetBrains Mono", "Courier New", monospace';

// Inject Google Fonts once.
if (typeof document !== 'undefined' && !document.getElementById('wf-fonts')) {
  const l = document.createElement('link');
  l.id = 'wf-fonts';
  l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&family=Architects+Daughter&family=Caveat:wght@400;700&family=JetBrains+Mono:wght@400;600&display=swap';
  document.head.appendChild(l);

  const s = document.createElement('style');
  s.textContent = `
    .wf { font-family: ${SKETCH_FONT}; color: ${INK}; background: ${PAPER}; }
    .wf-hand { font-family: ${HAND_FONT}; }
    .wf-mono { font-family: ${MONO}; }
    .wf-box { border: 1.5px solid ${INK}; border-radius: 4px; }
    .wf-box-dashed { border: 1.5px dashed ${INK}; border-radius: 4px; }
    .wf-box-wobble { border: 1.5px solid ${INK}; border-radius: 6px 10px 4px 8px / 8px 4px 10px 6px; }
    .wf-squiggle { background-image: repeating-linear-gradient(90deg, ${INK} 0 6px, transparent 6px 12px); height: 2px; }
    .wf-hatch { background-image: repeating-linear-gradient(45deg, ${INK} 0 1px, transparent 1px 5px); }
    .wf-hatch-light { background-image: repeating-linear-gradient(45deg, ${MUTED} 0 1px, transparent 1px 6px); }
    .wf-scribble-text { color: ${MUTED}; }
  `;
  document.head.appendChild(s);
}

// Sketchy bar — wavy fill, good for progress/skill indicators.
function WFBar({ pct = 60, w = 120, h = 10, color = INK }) {
  return (
    <div style={{ width: w, height: h, border: `1.5px solid ${INK}`, borderRadius: 2, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, width: `${pct}%`, background: color, opacity: 0.85 }} />
    </div>
  );
}

// Fake text lines — varying widths, ragged right.
function WFLines({ n = 3, w = '100%', gap = 5, size = 2 }) {
  const widths = ['96%', '88%', '78%', '92%', '70%', '85%'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} style={{ height: size, width: widths[(i * 3) % widths.length], background: INK, opacity: 0.75, borderRadius: 1 }} />
      ))}
    </div>
  );
}

// A short scribble label, handwritten vibe.
function WFLabel({ children, size = 13, color = INK, style = {} }) {
  return <span style={{ fontFamily: HAND_FONT, fontSize: size, color, lineHeight: 1.2, ...style }}>{children}</span>;
}

// Mono code-style label.
function WFMono({ children, size = 11, color = INK, style = {} }) {
  return <span style={{ fontFamily: MONO, fontSize: size, color, lineHeight: 1.3, ...style }}>{children}</span>;
}

// X'd placeholder (image / avatar).
function WFPlaceholder({ w = 80, h = 80, label, style = {} }) {
  return (
    <div style={{
      width: w, height: h, border: `1.5px solid ${INK}`, position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      borderRadius: 3, ...style,
    }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <line x1="0" y1="0" x2="100" y2="100" stroke={INK} strokeWidth="0.6" opacity="0.55" />
        <line x1="100" y1="0" x2="0" y2="100" stroke={INK} strokeWidth="0.6" opacity="0.55" />
      </svg>
      {label && <WFLabel size={11} color={MUTED} style={{ position: 'relative', background: PAPER, padding: '1px 4px' }}>{label}</WFLabel>}
    </div>
  );
}

// Sketchy button.
function WFBtn({ children, filled = false, w, style = {} }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      padding: '7px 14px', border: `1.5px solid ${INK}`,
      borderRadius: '6px 10px 5px 9px / 9px 5px 10px 6px',
      background: filled ? INK : 'transparent',
      color: filled ? PAPER : INK,
      fontFamily: HAND_FONT, fontSize: 13,
      minWidth: w, ...style,
    }}>{children}</div>
  );
}

// Squiggly arrow — used for annotations.
function WFArrow({ dir = 'down', len = 50, style = {} }) {
  const rot = { down: 90, up: -90, right: 0, left: 180 }[dir] || 0;
  return (
    <svg width={len} height="16" viewBox={`0 0 ${len} 16`} style={{ transform: `rotate(${rot}deg)`, ...style }}>
      <path d={`M2 8 Q ${len*0.25} 2, ${len*0.5} 8 T ${len-8} 8`} fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
      <path d={`M${len-12} 3 L${len-4} 8 L${len-12} 13`} fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Inline post-it / annotation (in-canvas, not floating).
function WFNote({ children, style = {}, rotate = -1 }) {
  return (
    <div style={{
      background: '#fef08a', color: '#3d2e05',
      padding: '6px 9px', fontFamily: HAND_FONT, fontSize: 12, lineHeight: 1.35,
      boxShadow: '0 1px 3px rgba(0,0,0,.15)', transform: `rotate(${rotate}deg)`,
      maxWidth: 200, ...style,
    }}>{children}</div>
  );
}

// Accent dot (green — hinting at final brand color).
function WFAccentDot({ size = 8, style = {} }) {
  return <span style={{ display: 'inline-block', width: size, height: size, borderRadius: '50%', background: ACCENT, ...style }} />;
}

// Section header row inside a wireframe (small tag + title).
function WFSecHeader({ tag, title, style = {} }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, ...style }}>
      <WFMono size={10} color={MUTED}>{tag}</WFMono>
      <div style={{ flex: 1, height: 1.5, background: INK, opacity: 0.3 }} />
      <WFLabel size={14}>{title}</WFLabel>
    </div>
  );
}

// Scroll-indicator stub: chevron + "scroll" label.
function WFScrollIndicator({ style = {} }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, ...style }}>
      <WFMono size={9} color={MUTED}>scroll ↓</WFMono>
      <svg width="14" height="8" viewBox="0 0 14 8"><path d="M1 1 L7 7 L13 1" fill="none" stroke={MUTED} strokeWidth="1.3" strokeLinecap="round" /></svg>
    </div>
  );
}

// Generic page/container frame — use for full-viewport wireframes.
function WFFrame({ children, w = 900, h = 620, label, topBar = true, style = {} }) {
  return (
    <div className="wf" style={{ width: w, height: h, background: PAPER, position: 'relative', overflow: 'hidden', ...style }}>
      {topBar && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', borderBottom: `1px dashed ${MUTED}`, opacity: 0.7 }}>
          <div style={{ width: 8, height: 8, borderRadius: 4, border: `1px solid ${INK}` }} />
          <div style={{ width: 8, height: 8, borderRadius: 4, border: `1px solid ${INK}` }} />
          <div style={{ width: 8, height: 8, borderRadius: 4, border: `1px solid ${INK}` }} />
          <WFMono size={10} color={MUTED} style={{ marginLeft: 8 }}>hamidjaved.dev — {label}</WFMono>
        </div>
      )}
      {children}
    </div>
  );
}

Object.assign(window, {
  INK, PAPER, MUTED, ACCENT, ACCENT_SOFT,
  SKETCH_FONT, HAND_FONT, MONO,
  WFBar, WFLines, WFLabel, WFMono, WFPlaceholder, WFBtn, WFArrow,
  WFNote, WFAccentDot, WFSecHeader, WFScrollIndicator, WFFrame,
});
