// Direction B — TERMINAL / CLI
// Whole portfolio is a fake shell session. Navigation by typed commands.
// Unconventional but very on-brand for a "developer aesthetic" brief.

function DirectionBTerminal() {
  const W = 900, H = 620;
  return (
    <WFFrame w={W} h={H} label="direction-B / terminal-shell" topBar={false}>
      {/* terminal chrome */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', background: '#0d0d0d' }}>
        <div style={{ width: 10, height: 10, borderRadius: 5, background: '#ff5f57' }} />
        <div style={{ width: 10, height: 10, borderRadius: 5, background: '#febc2e' }} />
        <div style={{ width: 10, height: 10, borderRadius: 5, background: '#28c840' }} />
        <WFMono size={10} color="#888" style={{ marginLeft: 12 }}>hamid@javed.dev — ~/portfolio — 80×24</WFMono>
      </div>
      <div style={{ background: '#0d0d0d', color: '#00ff88', fontFamily: MONO, padding: 18, height: H - 28 - 26, position: 'relative', overflow: 'hidden' }}>
        <div style={{ fontSize: 11, lineHeight: 1.55, color: '#888' }}>
          <div>Last login: Tue Apr 21 09:42 on console</div>
          <div>Welcome to <span style={{ color: '#00ff88' }}>hamid.sh</span>. type <span style={{ color: '#fff' }}>help</span> to begin.</div>
        </div>

        <div style={{ marginTop: 12, fontSize: 12, lineHeight: 1.7 }}>
          <div><span style={{ color: '#888' }}>~</span> <span style={{ color: '#00ff88' }}>$</span> whoami</div>
          <div style={{ color: '#eee', paddingLeft: 16 }}>
            <span style={{ fontFamily: HAND_FONT, fontSize: 28, color: '#fff' }}>Hamid Javed</span>
            <div style={{ color: '#00ff88', fontSize: 11, marginTop: 2 }}>role: software_engineer</div>
            <div style={{ color: '#888', fontSize: 11 }}>status: <span style={{ color: '#00ff88' }}>● open_to_work</span>  loc: UK  xp: 5y+</div>
          </div>

          <div style={{ marginTop: 10 }}><span style={{ color: '#888' }}>~</span> <span style={{ color: '#00ff88' }}>$</span> ls projects/</div>
          <div style={{ color: '#eee', paddingLeft: 16, fontSize: 11 }}>
            <div>drwxr-xr-x  project-alpha/   <span style={{ color: '#888' }}>// saas dashboard · TS React</span></div>
            <div>drwxr-xr-x  project-beta/    <span style={{ color: '#888' }}>// api gateway · Go</span></div>
            <div>drwxr-xr-x  project-gamma/   <span style={{ color: '#888' }}>// mobile app · RN</span></div>
          </div>

          <div style={{ marginTop: 10 }}><span style={{ color: '#888' }}>~</span> <span style={{ color: '#00ff88' }}>$</span> cat skills.json | jq</div>
          <div style={{ color: '#eee', paddingLeft: 16, fontSize: 10.5 }}>
            <div><span style={{ color: '#fff' }}>{'{'}</span></div>
            <div>  <span style={{ color: '#ffca58' }}>"frontend"</span>: [<span style={{ color: '#00ff88' }}>"React"</span>, <span style={{ color: '#00ff88' }}>"TS"</span>, <span style={{ color: '#00ff88' }}>"Next"</span>],</div>
            <div>  <span style={{ color: '#ffca58' }}>"backend"</span>:  [<span style={{ color: '#00ff88' }}>"Node"</span>, <span style={{ color: '#00ff88' }}>"Go"</span>, <span style={{ color: '#00ff88' }}>"PG"</span>],</div>
            <div>  <span style={{ color: '#ffca58' }}>"devops"</span>:   [<span style={{ color: '#00ff88' }}>"AWS"</span>, <span style={{ color: '#00ff88' }}>"K8s"</span>, <span style={{ color: '#00ff88' }}>"TF"</span>]</div>
            <div><span style={{ color: '#fff' }}>{'}'}</span></div>
          </div>

          <div style={{ marginTop: 10 }}><span style={{ color: '#888' }}>~</span> <span style={{ color: '#00ff88' }}>$</span> <span style={{ color: '#fff' }}>_</span><span style={{ display: 'inline-block', width: 7, height: 14, background: '#00ff88', marginLeft: 1, verticalAlign: -2 }} /></div>
        </div>

        {/* suggestion chips along bottom act like nav */}
        <div style={{ position: 'absolute', bottom: 14, left: 18, right: 18, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['./hire','open projects/','cat experience.md','./cv --download','contact'].map(c => (
            <div key={c} style={{ border: '1px solid #00ff88', color: '#00ff88', padding: '3px 8px', fontFamily: MONO, fontSize: 10, borderRadius: 2 }}>{c}</div>
          ))}
        </div>

        <WFNote style={{ position: 'absolute', top: 70, right: 18 }} rotate={3}>
          Type commands OR click chips to navigate. Output animates line-by-line (typing effect).
        </WFNote>
        <WFNote style={{ position: 'absolute', bottom: 54, right: 18 }} rotate={-2}>
          `./hire` opens contact modal. `open projects/alpha` opens project detail.
        </WFNote>
      </div>
    </WFFrame>
  );
}

Object.assign(window, { DirectionBTerminal });
