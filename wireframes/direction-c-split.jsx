// Direction C — SPLIT PANEL / IDE
// Fixed left sidebar (file-tree style nav) + main content pane.
// Feels like a dev IDE. Content scrolls inside the right pane; nav stays put.

function DirectionCSplitIDE() {
  const W = 900, H = 620;
  const NAV_W = 200;
  return (
    <WFFrame w={W} h={H} label="direction-C / split-IDE">
      <div style={{ display: 'flex', height: H - 28 }}>
        {/* LEFT — persistent nav / filetree */}
        <div style={{ width: NAV_W, borderRight: `1.5px solid ${INK}`, padding: '16px 12px', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <div style={{ width: 28, height: 28, border: `1.5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HAND_FONT, fontWeight: 700 }}>HJ</div>
            <div>
              <WFLabel size={12} style={{ fontWeight: 700 }}>Hamid Javed</WFLabel>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <WFAccentDot size={6} />
                <WFMono size={9} color={MUTED}>available</WFMono>
              </div>
            </div>
          </div>

          <WFMono size={9} color={MUTED} style={{ letterSpacing: 1 }}>EXPLORER</WFMono>
          <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {[
              ['▼','portfolio/',true],
              ['  ▸','about.md',false],
              ['  ▸','skills.json',false],
              ['  ▼','projects/',true],
              ['      ◆','alpha.tsx',true],
              ['      ◇','beta.go',false],
              ['      ◇','gamma.rn',false],
              ['  ▸','experience.md',false],
              ['  ▸','contact.vcf',false],
            ].map(([ic, name, active], i) => (
              <div key={i} style={{
                padding: '3px 6px', fontFamily: MONO, fontSize: 10.5,
                background: active ? ACCENT_SOFT : 'transparent',
                color: active ? INK : MUTED,
                borderLeft: active ? `2px solid ${ACCENT}` : '2px solid transparent',
              }}>{ic} {name}</div>
            ))}
          </div>

          <div style={{ position: 'absolute', bottom: 14, left: 12, right: 12 }}>
            <WFBtn filled style={{ width: '100%', padding: '8px 10px' }}>Hire Me →</WFBtn>
            <div style={{ marginTop: 6, display: 'flex', gap: 6 }}>
              {['gh','in','@'].map(s => (
                <div key={s} style={{ width: 26, height: 26, border: `1px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <WFMono size={9}>{s}</WFMono>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — scrollable content pane with tab bar */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', borderBottom: `1.5px solid ${INK}`, fontFamily: MONO, fontSize: 10.5 }}>
            {[['alpha.tsx',true],['README.md',false]].map(([n,a], i) => (
              <div key={i} style={{
                padding: '7px 14px',
                background: a ? ACCENT_SOFT : 'transparent',
                borderRight: `1px solid ${INK}`,
                borderBottom: a ? 'none' : `1.5px solid ${INK}`,
                marginBottom: a ? -1.5 : 0,
                color: a ? INK : MUTED,
              }}>◆ {n} ×</div>
            ))}
            <div style={{ flex: 1, borderBottom: `1.5px solid ${INK}`, marginBottom: -1.5 }} />
          </div>

          <div style={{ flex: 1, padding: 20, position: 'relative', overflow: 'hidden' }}>
            {/* project detail view open inside the pane */}
            <WFMono size={10} color={MUTED}>projects/alpha.tsx</WFMono>
            <div style={{ fontFamily: HAND_FONT, fontSize: 32, fontWeight: 700, marginTop: 4 }}>
              Project Alpha <span style={{ color: ACCENT }}>◆</span>
            </div>
            <WFLines n={2} gap={4} />
            <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
              {['React','TypeScript','Postgres','AWS'].map(t => (
                <div key={t} style={{ border: `1px solid ${INK}`, padding: '2px 7px' }}>
                  <WFMono size={9}>{t}</WFMono>
                </div>
              ))}
            </div>
            <WFPlaceholder w="100%" h={140} label="hero screenshot" style={{ marginTop: 14 }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 10 }}>
              <WFPlaceholder w="100%" h={70} />
              <WFPlaceholder w="100%" h={70} />
            </div>
            <div style={{ marginTop: 12, display: 'flex', gap: 10 }}>
              <WFBtn>↗ live site</WFBtn>
              <WFBtn>↗ github</WFBtn>
            </div>

            <WFNote style={{ position: 'absolute', bottom: 16, right: 16 }} rotate={2}>
              Click a file → opens as a tab. Sections (about/skills/xp) = markdown files. Projects = .tsx. Native feel.
            </WFNote>
          </div>

          <div style={{ padding: '4px 14px', borderTop: `1.5px solid ${INK}`, background: ACCENT_SOFT, display: 'flex', gap: 14 }}>
            <WFMono size={9} color={INK}>● main</WFMono>
            <WFMono size={9} color={INK}>{'↕ scroll / ⌘K search'}</WFMono>
            <div style={{ flex: 1 }} />
            <WFMono size={9} color={INK}>UTF-8</WFMono>
            <WFMono size={9} color={INK}>Ln 1, Col 1</WFMono>
          </div>
        </div>
      </div>
    </WFFrame>
  );
}

Object.assign(window, { DirectionCSplitIDE });
