// Direction D — HORIZONTAL SLABS
// Page scrolls sideways through "chapters". Scroll-wheel maps to horizontal.
// Spatial / cinematic feel. Each chapter has its own full-viewport slab.

function DirectionDHorizontal() {
  const W = 900, H = 620;
  const slabW = 700;
  const slabs = [
    { tag: '00 / intro', title: 'Hamid Javed' },
    { tag: '01 / about', title: 'about' },
    { tag: '02 / skills', title: 'stack' },
    { tag: '03 / work', title: 'projects' },
    { tag: '04 / xp', title: 'timeline' },
    { tag: '05 / contact', title: 'say hi' },
  ];
  return (
    <WFFrame w={W} h={H} label="direction-D / horizontal-slabs">
      {/* fixed HUD */}
      <div style={{ position: 'absolute', top: 38, left: 20, display: 'flex', alignItems: 'center', gap: 10, zIndex: 5 }}>
        <div style={{ width: 30, height: 30, border: `1.5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HAND_FONT, fontWeight: 700 }}>HJ</div>
      </div>
      <div style={{ position: 'absolute', top: 44, right: 24, zIndex: 5, display: 'flex', alignItems: 'center', gap: 8 }}>
        <WFMono size={10} color={MUTED}>02/06</WFMono>
        <div style={{ width: 120, height: 3, background: '#eee', position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '33%', background: ACCENT }} />
        </div>
      </div>

      {/* horizontal track */}
      <div style={{ position: 'absolute', top: 76, bottom: 60, left: 0, right: 0, overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: 20, padding: '0 50px', height: '100%', transform: 'translateX(-120px)' }}>
          {slabs.map((s, i) => (
            <div key={i} className="wf-box" style={{
              width: slabW * 0.42, flexShrink: 0, padding: 16, position: 'relative',
              background: i === 1 ? ACCENT_SOFT : PAPER,
              opacity: i < 1 ? 0.4 : 1,
            }}>
              <WFMono size={9} color={MUTED}>{s.tag}</WFMono>
              <div style={{ fontFamily: HAND_FONT, fontSize: 28, fontWeight: 700, marginTop: 4 }}>{s.title}</div>
              {i === 0 && <>
                <div style={{ fontFamily: HAND_FONT, fontSize: 34, marginTop: 10, color: ACCENT }}>{'<hi/>'}</div>
                <div style={{ marginTop: 14 }}><WFBtn filled>Hire Me</WFBtn></div>
              </>}
              {i === 1 && <>
                <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                  <WFPlaceholder w={70} h={86} label="me" />
                  <div style={{ flex: 1 }}>
                    <WFLines n={4} gap={5} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                  <WFLabel size={11}>5+ years</WFLabel>
                  <WFLabel size={11}>UK</WFLabel>
                </div>
              </>}
              {i === 2 && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 12 }}>
                  {['Frontend','Backend','DevOps','Tools'].map(c => (
                    <div key={c} className="wf-box-dashed" style={{ padding: 6 }}>
                      <WFLabel size={10} style={{ fontWeight: 700 }}>{c}</WFLabel>
                      <WFBar pct={70} w={'100%'} h={5} />
                    </div>
                  ))}
                </div>
              )}
              {i === 3 && (
                <div style={{ marginTop: 12 }}>
                  <WFPlaceholder w="100%" h={80} label="hero project" />
                  <div style={{ display: 'flex', gap: 5, marginTop: 6 }}>
                    {[1,2,3].map(k => <div key={k} style={{ width: 18, height: 18, border: `1px solid ${INK}` }} />)}
                    <WFMono size={8} color={MUTED} style={{ alignSelf: 'center', marginLeft: 4 }}>carousel</WFMono>
                  </div>
                </div>
              )}
              {i === 4 && (
                <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[1,2,3].map(k => (
                    <div key={k} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <div style={{ width: 8, height: 8, borderRadius: 4, background: ACCENT }} />
                      <WFLabel size={11} style={{ fontWeight: 700 }}>Co. {k}</WFLabel>
                      <WFMono size={9} color={MUTED}>{2026 - k * 2}</WFMono>
                    </div>
                  ))}
                </div>
              )}
              {i === 5 && (
                <div style={{ marginTop: 14 }}>
                  <WFLabel size={14} style={{ fontWeight: 700 }}>hi@hamidjaved.dev</WFLabel>
                  <WFLines n={1} />
                  <WFBtn filled style={{ marginTop: 8 }}>→ send</WFBtn>
                </div>
              )}
              <WFMono size={8} color={MUTED} style={{ position: 'absolute', bottom: 8, right: 10 }}>0{i}</WFMono>
            </div>
          ))}
        </div>
      </div>

      {/* footer — scroll hint */}
      <div style={{ position: 'absolute', bottom: 14, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
        <svg width="18" height="12" viewBox="0 0 18 12"><path d="M2 6 L16 6 M11 1 L16 6 L11 11" fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <WFMono size={10} color={MUTED}>scroll → · wheel maps to horizontal · keyboard ←/→</WFMono>
      </div>

      <WFNote style={{ position: 'absolute', top: 90, right: 24 }} rotate={-3}>
        Cinematic. Parallax layers move at different speeds between slabs.
      </WFNote>
    </WFFrame>
  );
}

Object.assign(window, { DirectionDHorizontal });
