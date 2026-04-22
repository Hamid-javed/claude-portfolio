// Direction A — CLASSIC SCROLL
// Conventional long-scroll portfolio. Every section stacks vertically.
// This is the baseline — safe, familiar, matches the brief literally.

function DirectionAClassic() {
  const W = 900, H = 620;
  return (
    <WFFrame w={W} h={H} label="direction-A / classic-scroll">
      <div style={{ height: H - 28, overflow: 'hidden', position: 'relative' }}>
        {/* sticky top nav */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', alignItems: 'center', padding: '14px 28px', zIndex: 5, background: PAPER }}>
          <WFLabel size={16} style={{ fontWeight: 700 }}>HJ</WFLabel>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', gap: 18 }}>
            {['about','skills','work','xp','contact'].map(x => (
              <WFMono key={x} size={11} color={MUTED}>{x}</WFMono>
            ))}
          </div>
        </div>

        {/* HERO */}
        <div style={{ padding: '56px 36px 28px', borderBottom: `1px dashed ${MUTED}`, position: 'relative', minHeight: 300 }}>
          {/* noise/grid bg hint */}
          <div className="wf-hatch-light" style={{ position: 'absolute', inset: 0, opacity: 0.35, pointerEvents: 'none' }} />
          <div style={{ position: 'relative' }}>
            <WFMono size={10} color={MUTED}>{'> whoami'}</WFMono>
            <div style={{ fontFamily: HAND_FONT, fontSize: 58, lineHeight: 1, letterSpacing: -1, marginTop: 6, fontWeight: 700 }}>
              Hamid <span style={{ color: ACCENT }}>Javed</span><span style={{ color: ACCENT }}>_</span>
            </div>
            <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              <WFMono size={13}>Software Engineer</WFMono>
              <div style={{ width: 8, height: 14, background: ACCENT }} />
            </div>
            <div style={{ marginTop: 22, display: 'flex', gap: 10 }}>
              <WFBtn filled>Hire Me →</WFBtn>
              <WFBtn>↓ Download CV</WFBtn>
            </div>
          </div>
          <WFNote style={{ position: 'absolute', top: 40, right: 30 }} rotate={3}>
            typewriter / glitch on title. particles bg tinted green.
          </WFNote>
          <WFScrollIndicator style={{ position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)' }} />
        </div>

        {/* ABOUT */}
        <div style={{ padding: '24px 36px', borderBottom: `1px dashed ${MUTED}`, display: 'flex', gap: 24, alignItems: 'center' }}>
          <WFPlaceholder w={110} h={130} label="avatar" />
          <div style={{ flex: 1 }}>
            <WFSecHeader tag="02 // about" title="who is he" />
            <WFLines n={4} gap={5} />
            <div style={{ display: 'flex', gap: 18, marginTop: 12 }}>
              {[['5+','years'],['30+','projects'],['remote','UK']].map(([v,l], i) => (
                <div key={i}>
                  <WFLabel size={18} style={{ fontWeight: 700 }}>{v}</WFLabel>
                  <div><WFMono size={9} color={MUTED}>{l}</WFMono></div>
                </div>
              ))}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <WFAccentDot />
                <WFMono size={10} color={MUTED}>open to work</WFMono>
              </div>
            </div>
          </div>
        </div>

        {/* SKILLS */}
        <div style={{ padding: '20px 36px', borderBottom: `1px dashed ${MUTED}` }}>
          <WFSecHeader tag="03 // skills" title="stack" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            {['Frontend','Backend','DevOps','Tools'].map(cat => (
              <div key={cat} className="wf-box" style={{ padding: 10 }}>
                <WFLabel size={12} style={{ fontWeight: 700 }}>{cat}</WFLabel>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 7 }}>
                  {[1,2,3].map(i => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 14, height: 14, border: `1px solid ${INK}` }} />
                      <WFBar pct={50 + i * 15} w={70} h={6} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PROJECTS */}
        <div style={{ padding: '20px 36px', borderBottom: `1px dashed ${MUTED}` }}>
          <WFSecHeader tag="04 // work" title="projects" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[1,2,3].map(i => (
              <div key={i} className="wf-box" style={{ padding: 8 }}>
                <WFPlaceholder w="100%" h={70} label={`project ${i}`} />
                <div style={{ marginTop: 7 }}>
                  <WFLabel size={12} style={{ fontWeight: 700 }}>Project {i}</WFLabel>
                  <WFLines n={2} gap={3} />
                  <div style={{ display: 'flex', gap: 4, marginTop: 5 }}>
                    {['TS','React','Node'].map(t => (
                      <WFMono key={t} size={8} style={{ border: `1px solid ${MUTED}`, padding: '1px 4px', color: MUTED }}>{t}</WFMono>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* EXPERIENCE hint */}
        <div style={{ padding: '20px 36px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <WFSecHeader tag="05 // xp" title="timeline" style={{ flex: 1, marginBottom: 0 }} />
        </div>

        <WFNote style={{ position: 'absolute', bottom: 18, right: 24 }} rotate={-2}>
          Whole page scrolls. Each section has fade-up + stagger on scroll-into-view.
        </WFNote>
      </div>
    </WFFrame>
  );
}

Object.assign(window, { DirectionAClassic });
