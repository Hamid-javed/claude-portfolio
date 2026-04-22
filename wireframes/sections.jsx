// Section-level deep-dives: project detail, experience detail, skills variants.

function ProjectDetailFullscreen() {
  return (
    <div className="wf" style={{ width: 520, height: 420, position: 'relative', background: PAPER }}>
      {/* fullscreen takeover — dimmed surrounding page hint */}
      <div className="wf-hatch-light" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />
      <div className="wf-box" style={{ position: 'absolute', top: 14, left: 14, right: 14, bottom: 14, background: PAPER, padding: 14, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start' }}>
          <div>
            <WFMono size={9} color={MUTED}>project · 01 / 08</WFMono>
            <div style={{ fontFamily: HAND_FONT, fontSize: 26, fontWeight: 700, marginTop: 2 }}>Project Alpha</div>
          </div>
          <div style={{ flex: 1 }} />
          <WFMono size={14}>×</WFMono>
        </div>
        <div style={{ display: 'flex', gap: 5, marginTop: 8 }}>
          {['TS','React','Node','PG','AWS'].map(t => (
            <div key={t} style={{ border: `1px solid ${INK}`, padding: '1px 6px' }}><WFMono size={8}>{t}</WFMono></div>
          ))}
        </div>
        <WFPlaceholder w="100%" h={110} label="hero screenshot" style={{ marginTop: 10 }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 5, marginTop: 6 }}>
          {[1,2,3,4].map(i => <WFPlaceholder key={i} w="100%" h={38} />)}
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
          <div style={{ flex: 1.5 }}>
            <WFLabel size={11} style={{ fontWeight: 700 }}>overview</WFLabel>
            <WFLines n={3} gap={3} />
          </div>
          <div style={{ flex: 1 }}>
            <WFLabel size={11} style={{ fontWeight: 700 }}>highlights</WFLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginTop: 4 }}>
              {[1,2,3].map(i => (
                <div key={i} style={{ display: 'flex', gap: 4 }}>
                  <WFAccentDot size={6} style={{ marginTop: 4 }} />
                  <WFLines n={1} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 12, left: 14, right: 14, display: 'flex', gap: 8, alignItems: 'center' }}>
          <WFBtn filled>↗ live</WFBtn>
          <WFBtn>↗ github</WFBtn>
          <div style={{ flex: 1 }} />
          <WFMono size={9} color={MUTED}>← prev · next →</WFMono>
        </div>
      </div>
      <WFNote style={{ position: 'absolute', top: -10, right: 8 }} rotate={4}>
        Fullscreen takeover — animates in w/ clip-path reveal from card origin.
      </WFNote>
    </div>
  );
}

function ExperienceTimeline() {
  return (
    <div className="wf" style={{ width: 520, height: 420, padding: 18, background: PAPER, position: 'relative' }}>
      <WFSecHeader tag="05 // xp" title="vertical timeline" />
      <div style={{ position: 'relative', marginTop: 8 }}>
        <div style={{ position: 'absolute', left: 14, top: 6, bottom: 6, width: 1.5, background: INK }} />
        {[
          ['2024 — now','Senior Engineer','Acme Corp'],
          ['2022 — 24','Full-stack Eng','Beta Labs'],
          ['2020 — 22','Jr. Developer','Gamma Studio'],
        ].map((row, i) => (
          <div key={i} style={{ display: 'flex', gap: 14, marginBottom: 18, position: 'relative' }}>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ width: 12, height: 12, borderRadius: 6, background: i === 0 ? ACCENT : PAPER, border: `1.5px solid ${INK}`, marginLeft: 8, marginTop: 4 }} />
            </div>
            <div style={{ flex: 1 }}>
              <WFMono size={9} color={MUTED}>{row[0]}</WFMono>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <WFLabel size={14} style={{ fontWeight: 700 }}>{row[1]}</WFLabel>
                <WFMono size={10} color={MUTED}>@ {row[2]}</WFMono>
              </div>
              <WFLines n={2} gap={3} />
              <WFMono size={8} color={ACCENT} style={{ marginTop: 4 }}>click to expand →</WFMono>
            </div>
          </div>
        ))}
      </div>
      <WFNote style={{ position: 'absolute', top: 12, right: 12 }} rotate={2}>
        Click a node → slide-in side panel w/ full responsibilities, tech, links.
      </WFNote>
    </div>
  );
}

function ExperienceDetailPanel() {
  return (
    <div className="wf" style={{ width: 520, height: 420, background: PAPER, position: 'relative', display: 'flex' }}>
      <div style={{ flex: 1, padding: 14, position: 'relative' }}>
        <div className="wf-hatch-light" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />
        <WFLabel size={10} color={MUTED} style={{ position: 'relative' }}>... timeline dimmed in bg ...</WFLabel>
      </div>
      {/* slide-in panel */}
      <div style={{ width: 280, borderLeft: `1.5px solid ${INK}`, padding: 14, background: PAPER, position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <WFMono size={9} color={MUTED}>experience/01</WFMono>
          <div style={{ flex: 1 }} />
          <WFMono size={12}>×</WFMono>
        </div>
        <div style={{ fontFamily: HAND_FONT, fontSize: 20, fontWeight: 700, marginTop: 4 }}>Senior Engineer</div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <WFMono size={10}>@ Acme Corp</WFMono>
          <WFMono size={9} color={ACCENT}>↗ linkedin</WFMono>
          <WFMono size={9} color={ACCENT}>↗ site</WFMono>
        </div>
        <WFMono size={9} color={MUTED} style={{ marginTop: 2, display: 'block' }}>2024 — present · London</WFMono>

        <div style={{ marginTop: 10 }}>
          <WFLabel size={11} style={{ fontWeight: 700 }}>responsibilities</WFLabel>
          <div style={{ marginTop: 4, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {[1,2,3,4].map(i => (
              <div key={i} style={{ display: 'flex', gap: 5 }}>
                <WFMono size={10} color={ACCENT}>▸</WFMono>
                <WFLines n={1} />
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 10 }}>
          <WFLabel size={11} style={{ fontWeight: 700 }}>achievements</WFLabel>
          <div style={{ marginTop: 4, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {[1,2].map(i => (
              <div key={i} style={{ display: 'flex', gap: 5 }}>
                <WFAccentDot size={6} style={{ marginTop: 4 }} />
                <WFLines n={1} />
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 10 }}>
          <WFLabel size={11} style={{ fontWeight: 700 }}>stack</WFLabel>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 4 }}>
            {['Go','TS','K8s','AWS','PG'].map(t => (
              <div key={t} style={{ border: `1px solid ${INK}`, padding: '1px 5px' }}><WFMono size={8}>{t}</WFMono></div>
            ))}
          </div>
        </div>
      </div>
      <WFNote style={{ position: 'absolute', top: -10, left: 140 }} rotate={-3}>
        Side-panel slides in from right. Timeline stays visible on left.
      </WFNote>
    </div>
  );
}

function SkillsBadgeCloud() {
  const skills = [
    ['React',22],['TS',20],['Node',18],['Go',16],['Postgres',15],['AWS',17],
    ['K8s',13],['Docker',14],['Redis',11],['GraphQL',13],['Next',15],['Vite',11],
    ['Tailwind',12],['Jest',10],['TF',12],['Figma',10],['Linux',12],['Git',11],
  ];
  return (
    <div className="wf" style={{ width: 520, height: 420, padding: 18, background: PAPER, position: 'relative' }}>
      <WFSecHeader tag="03 // skills" title="badge cloud — size = proficiency" />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16, alignItems: 'center' }}>
        {skills.map(([n, s], i) => (
          <div key={i} style={{
            border: `1.5px solid ${INK}`, padding: `${s/3}px ${s/1.6}px`,
            fontFamily: HAND_FONT, fontSize: s - 2, fontWeight: 700,
            borderRadius: '8px 5px 9px 4px / 4px 9px 5px 8px',
            background: i % 4 === 0 ? ACCENT_SOFT : 'transparent',
          }}>{n}</div>
        ))}
      </div>
      <WFNote style={{ position: 'absolute', bottom: 14, right: 14 }} rotate={2}>
        Badges bob in on scroll, staggered. Hover → lifts + glows green.
      </WFNote>
    </div>
  );
}

function SkillsProgressGrid() {
  return (
    <div className="wf" style={{ width: 520, height: 420, padding: 18, background: PAPER, position: 'relative' }}>
      <WFSecHeader tag="03 // skills" title="progress bars — grouped" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 10 }}>
        {[
          ['Frontend',[['React',92],['TS',88],['Next',80]]],
          ['Backend',[['Node',85],['Go',75],['PG',82]]],
          ['DevOps',[['AWS',78],['K8s',70],['TF',72]]],
          ['Tools',[['Git',95],['Figma',60],['Linux',85]]],
        ].map(([cat, items]) => (
          <div key={cat}>
            <WFLabel size={12} style={{ fontWeight: 700 }}>{cat}</WFLabel>
            <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {items.map(([n, p], i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <WFMono size={10}>{n}</WFMono>
                    <WFMono size={9} color={MUTED}>{p}%</WFMono>
                  </div>
                  <WFBar pct={p} w="100%" h={5} color={ACCENT} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillsConstellation() {
  return (
    <div className="wf" style={{ width: 520, height: 420, padding: 18, background: PAPER, position: 'relative', overflow: 'hidden' }}>
      <WFSecHeader tag="03 // skills" title="constellation / graph" />
      <svg viewBox="0 0 480 320" style={{ width: '100%', marginTop: 4 }}>
        {/* connecting lines */}
        {[[240,160,120,100],[240,160,360,100],[240,160,140,240],[240,160,340,240],[240,160,240,60],[120,100,140,240],[360,100,340,240]].map((c, i) => (
          <line key={i} x1={c[0]} y1={c[1]} x2={c[2]} y2={c[3]} stroke={INK} strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />
        ))}
        {[
          [240,160,'React',26,true],[120,100,'TS',18],[360,100,'Node',18],
          [140,240,'AWS',16],[340,240,'Go',16],[240,60,'Next',14],
          [80,200,'PG',12],[400,200,'K8s',12],[200,280,'Redis',11],[290,290,'TF',10],
        ].map(([x,y,n,r,hi], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill={hi ? ACCENT_SOFT : PAPER} stroke={INK} strokeWidth="1.2" />
            <text x={x} y={y+3} textAnchor="middle" fontFamily={HAND_FONT} fontSize={r * 0.55} fontWeight="700" fill={INK}>{n}</text>
          </g>
        ))}
      </svg>
      <WFNote style={{ position: 'absolute', top: 18, right: 14 }} rotate={3}>
        Nodes drift slowly (float). Hover a node → edges light up green.
      </WFNote>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div style={{ width: 520, height: 420, background: '#0a0a0a', color: '#eee', fontFamily: MONO, padding: 24, position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <div style={{ width: 10, height: 10, background: ACCENT }} />
        <WFMono size={11} color="#888">booting hamid.sh...</WFMono>
      </div>
      <div style={{ marginTop: 30, fontSize: 12, lineHeight: 1.8 }}>
        <div style={{ color: '#888' }}>{'> initializing...'}</div>
        <div style={{ color: ACCENT }}>{'> loading modules [react, framer, three]'}</div>
        <div style={{ color: ACCENT }}>{'> fetching projects.json'}</div>
        <div style={{ color: '#888' }}>{'> rendering hero <particles/>'}</div>
        <div style={{ color: '#eee' }}>{'> ready. '}<span style={{ display: 'inline-block', width: 7, height: 12, background: ACCENT, verticalAlign: -2 }} /></div>
      </div>

      <div style={{ position: 'absolute', bottom: 60, left: 24, right: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <WFMono size={10} color="#eee">LOADING</WFMono>
          <WFMono size={10} color={ACCENT}>73%</WFMono>
        </div>
        <div style={{ width: '100%', height: 4, background: '#222', position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, width: '73%', background: ACCENT, boxShadow: `0 0 8px ${ACCENT}` }} />
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 20, left: 24, right: 24, display: 'flex', justifyContent: 'space-between' }}>
        <WFMono size={9} color="#555">hamid.javed@portfolio — v1.0.0</WFMono>
        <WFMono size={9} color="#555">press any key to skip</WFMono>
      </div>

      <WFNote style={{ position: 'absolute', top: 18, right: 14 }} rotate={3}>
        Text types in line-by-line. Bar fills as content preloads. Slides up & fades out on complete.
      </WFNote>
    </div>
  );
}

// MOBILE — stacked responsive rendering of the chosen direction
function MobileClassic() {
  return (
    <div className="wf" style={{ width: 260, height: 480, background: PAPER, position: 'relative', borderRadius: 18, border: `2px solid ${INK}`, overflow: 'hidden' }}>
      {/* notch */}
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 80, height: 14, background: INK, borderRadius: '0 0 8px 8px', zIndex: 10 }} />
      <div style={{ padding: '24px 14px 10px', display: 'flex', alignItems: 'center' }}>
        <WFLabel size={13} style={{ fontWeight: 700 }}>HJ</WFLabel>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <div style={{ width: 18, height: 2, background: INK }} />
          <div style={{ width: 18, height: 2, background: INK }} />
        </div>
      </div>
      <div style={{ padding: '14px 14px 0' }}>
        <WFMono size={8} color={MUTED}>{'> whoami'}</WFMono>
        <div style={{ fontFamily: HAND_FONT, fontSize: 30, fontWeight: 700, lineHeight: 1, marginTop: 3 }}>
          Hamid<br/><span style={{ color: ACCENT }}>Javed_</span>
        </div>
        <WFMono size={10} style={{ marginTop: 5, display: 'block' }}>Software Engineer</WFMono>
        <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
          <WFBtn filled style={{ fontSize: 10, padding: '5px 9px' }}>Hire Me</WFBtn>
          <WFBtn style={{ fontSize: 10, padding: '5px 9px' }}>↓ CV</WFBtn>
        </div>
      </div>
      <div style={{ padding: '14px 14px 0', borderTop: `1px dashed ${MUTED}`, marginTop: 12 }}>
        <WFMono size={8} color={MUTED}>02 // about</WFMono>
        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
          <WFPlaceholder w={50} h={60} />
          <div style={{ flex: 1 }}><WFLines n={4} gap={3} size={1.5} /></div>
        </div>
      </div>
      <div style={{ padding: '10px 14px', borderTop: `1px dashed ${MUTED}`, marginTop: 10 }}>
        <WFMono size={8} color={MUTED}>03 // skills</WFMono>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 5, marginTop: 6 }}>
          {['Frontend','Backend','DevOps','Tools'].map(c => (
            <div key={c} className="wf-box" style={{ padding: 4 }}>
              <WFLabel size={9} style={{ fontWeight: 700 }}>{c}</WFLabel>
              <WFBar pct={70} w="100%" h={3} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: '10px 14px', borderTop: `1px dashed ${MUTED}`, marginTop: 8 }}>
        <WFMono size={8} color={MUTED}>04 // work</WFMono>
        <div style={{ display: 'flex', gap: 5, marginTop: 5, overflow: 'hidden' }}>
          {[1,2,3].map(i => (
            <div key={i} className="wf-box" style={{ padding: 4, minWidth: 80 }}>
              <WFPlaceholder w="100%" h={34} />
              <WFLabel size={9}>Proj {i}</WFLabel>
            </div>
          ))}
        </div>
        <WFMono size={7} color={MUTED} style={{ marginTop: 3, display: 'block' }}>swipe →</WFMono>
      </div>
    </div>
  );
}

function MobileDrawerNav() {
  return (
    <div className="wf" style={{ width: 260, height: 480, background: PAPER, position: 'relative', borderRadius: 18, border: `2px solid ${INK}`, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 80, height: 14, background: INK, borderRadius: '0 0 8px 8px', zIndex: 10 }} />
      <div style={{ padding: '24px 14px 10px', display: 'flex', alignItems: 'center' }}>
        <WFLabel size={13} style={{ fontWeight: 700 }}>HJ</WFLabel>
        <div style={{ flex: 1 }} />
        <WFMono size={14}>×</WFMono>
      </div>
      {/* open drawer state */}
      <div style={{ position: 'absolute', top: 52, bottom: 0, left: 0, right: 0, background: '#0a0a0a', padding: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {['01 home','02 about','03 skills','04 work','05 experience','06 contact'].map((x, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <WFMono size={10} color="#555">{x.slice(0,2)}</WFMono>
              <div style={{ fontFamily: HAND_FONT, fontSize: 26, fontWeight: 700, color: i === 0 ? ACCENT : '#eee' }}>{x.slice(3)}</div>
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20 }}>
          <WFMono size={9} color="#555">hi@hamidjaved.dev</WFMono>
          <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
            {['gh','in','@'].map(s => (
              <div key={s} style={{ width: 26, height: 26, border: '1px solid #555', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <WFMono size={8} color="#eee">{s}</WFMono>
              </div>
            ))}
          </div>
        </div>
      </div>
      <WFNote style={{ position: 'absolute', top: -8, right: -60 }} rotate={4}>
        Menu overlay — dark w/ green hover. Items stagger in.
      </WFNote>
    </div>
  );
}

function MobileLoading() {
  return (
    <div style={{ width: 260, height: 480, background: '#0a0a0a', color: '#eee', fontFamily: MONO, padding: 18, position: 'relative', borderRadius: 18, border: `2px solid ${INK}`, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 80, height: 14, background: '#000', borderRadius: '0 0 8px 8px' }} />
      <div style={{ marginTop: 100, textAlign: 'center' }}>
        <div style={{ fontFamily: HAND_FONT, fontSize: 30, fontWeight: 700, color: '#fff' }}>HJ<span style={{ color: ACCENT }}>.</span></div>
        <div style={{ fontSize: 9, color: '#555', marginTop: 2 }}>hamid.sh</div>
      </div>
      <div style={{ marginTop: 60, fontSize: 9, lineHeight: 1.7 }}>
        <div style={{ color: '#555' }}>{'> boot()'}</div>
        <div style={{ color: ACCENT }}>{'> modules loaded'}</div>
        <div style={{ color: '#eee' }}>{'> ready_'}</div>
      </div>
      <div style={{ position: 'absolute', bottom: 40, left: 18, right: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
          <WFMono size={9} color="#eee">LOADING</WFMono>
          <WFMono size={9} color={ACCENT}>73%</WFMono>
        </div>
        <div style={{ width: '100%', height: 3, background: '#222' }}>
          <div style={{ width: '73%', height: '100%', background: ACCENT }} />
        </div>
      </div>
    </div>
  );
}

function ContactHero() {
  return (
    <div className="wf" style={{ width: 520, height: 420, padding: 24, background: PAPER, position: 'relative' }}>
      <WFSecHeader tag="06 // contact" title="let's build" />
      <div style={{ marginTop: 18, textAlign: 'center' }}>
        <div style={{ fontFamily: HAND_FONT, fontSize: 38, fontWeight: 700, lineHeight: 1.1 }}>
          Let's build<br/>something <span style={{ color: ACCENT, textDecoration: 'underline wavy' }}>together</span>.
        </div>
        <div style={{ marginTop: 22, display: 'inline-block', borderBottom: `2px solid ${INK}` }}>
          <WFMono size={16}>hi@hamidjaved.dev ↗</WFMono>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 22 }}>
          {['github','linkedin','twitter','mail'].map(s => (
            <div key={s} style={{ padding: '6px 12px', border: `1.5px solid ${INK}`, borderRadius: '8px 4px 9px 5px / 5px 9px 4px 8px' }}>
              <WFMono size={10}>↗ {s}</WFMono>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 14, left: 24, right: 24, display: 'flex', justifyContent: 'space-between' }}>
        <WFMono size={9} color={MUTED}>© 2026 Hamid Javed</WFMono>
        <WFMono size={9} color={MUTED}>built w/ love · caffeine</WFMono>
      </div>
      <WFNote style={{ position: 'absolute', top: 18, right: 14 }} rotate={3}>
        Email underline has a wavy animated stroke. Icons tilt on hover.
      </WFNote>
    </div>
  );
}

Object.assign(window, {
  ProjectDetailFullscreen, ExperienceTimeline, ExperienceDetailPanel,
  SkillsBadgeCloud, SkillsProgressGrid, SkillsConstellation,
  LoadingScreen, MobileClassic, MobileDrawerNav, MobileLoading, ContactHero,
});
