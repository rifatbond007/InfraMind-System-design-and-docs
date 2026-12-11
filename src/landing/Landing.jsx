// InfraMind product landing page, laid out after infisical.com. The system design docs live at
// /system-design/ (the "Docs" tab). Every fact here comes from the infraMind repo; every product
// window shows example data and says so.
import { useEffect, useRef, useState } from 'react'
import { DOCS, Brand, Logo, useTheme, ThemeIconButton, Command, useReveal, useScrolled, useCycle } from './parts.jsx'

const STATUS_DATE = '11 Dec 2026'
const GITHUB = 'https://github.com/rifatbond007/inframind-core'

// Deterministic pseudo-random numbers so the decorative graphics render the same every time.
function rng(seed) {
  let a = seed
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function GitHubIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" /></svg>
}

/* ───────────────────────── Hero visuals ───────────────────────── */

// Faint squares scattered on a 44px grid behind the hero; denser on the right, clear behind the copy.
const PX_KINDS = ['dots', 'dots', 'dots', 'grid', 'grid', 'silver', 'lime', 'ink']
function PixelField() {
  const r = rng(5)
  const cells = []
  for (let row = 0; row < 20; row++) {
    for (let col = 0; col < 30; col++) {
      const right = col > 14
      const behindCopy = col < 14 && row > 4 && row < 15
      const p = behindCopy ? 0.015 : right ? 0.2 : 0.06
      if (r() > p) continue
      const kind = PX_KINDS[Math.floor(r() * PX_KINDS.length)]
      cells.push(
        <span key={`${row}-${col}`} className={'px ' + kind}
          style={{ left: col * 44, top: row * 44, '--dur': `${4 + r() * 5}s`, '--delay': `${-r() * 8}s`, '--peak': (0.35 + r() * 0.5).toFixed(2) }} />,
      )
    }
  }
  return <div className="px-field" aria-hidden="true">{cells}</div>
}

// Example product cards, fanned like a deck. Each is example data, not a real run.
// Each tab has its own rows. View fields: cols, grid, rows, and an optional foot (a graph walk).
const CARDS = [
  {
    key: 'signals', label: 'Signals', dot: 'blue', toggle: ['Redaction', true],
    cols: ['Signal', 'Service', 'State'], grid: '1fr 1.1fr 78px',
    views: {
      All: [['error rate', 'checkoutservice', ['anomaly', 'red']], ['p99 latency', 'frontend', ['normal', 'green']], ['error logs', 'cartservice', ['anomaly', 'red']], ['slow spans', 'checkoutservice', ['normal', 'green']], ['alert firing', 'checkoutservice', ['firing', 'amber']]],
      Metrics: [['error rate', 'checkoutservice', ['anomaly', 'red']], ['p99 latency', 'frontend', ['normal', 'green']], ['pod restarts', 'redis-cart', ['normal', 'green']]],
      Logs: [['error logs', 'cartservice', ['anomaly', 'red']], ['timeouts', 'checkoutservice', ['normal', 'green']], ['warnings', 'frontend', ['normal', 'green']]],
      Traces: [['failed calls', 'checkout → cart', ['anomaly', 'red']], ['slow spans', 'checkoutservice', ['normal', 'green']], ['call graph', 'all services', ['live', 'green']]],
    },
  },
  {
    key: 'alerts', label: 'Alerts', dot: 'amber', toggle: ['One per incident', true],
    cols: ['Channel', 'Incident', 'State'], grid: '1fr 1.2fr 70px',
    views: {
      All: [['Console', 'checkout path', ['sent', 'green']], ['Webhook', 'checkout path', ['sent', 'green']], ['Slack', '—', ['soon', 'grey']], ['Email', '—', ['soon', 'grey']]],
      Sent: [['Console', 'checkout path', ['sent', 'green']], ['Webhook', 'checkout path', ['sent', 'green']]],
      Acked: { cols: ['Action', 'Incident', 'State'], rows: [['POST /ack', 'checkout path', ['acked', 'green']], ['POST /resolve', 'frontend burst', ['resolved', 'green']]] },
    },
  },
  {
    key: 'incidents', label: 'Incidents', dot: 'red', toggle: ['Auto-group', true],
    cols: ['Incident', 'Severity', 'Status'], grid: '1fr 88px 84px',
    views: {
      All: [['checkout path', ['critical', 'red'], ['open', 'amber']], ['frontend burst', '—', ['resolved', 'green']]],
      Open: [['checkout path', ['critical', 'red'], ['open', 'amber']]],
      Resolved: [['frontend burst', '—', ['resolved', 'green']]],
    },
  },
  {
    key: 'rca', label: 'Root cause', dot: 'lime', toggle: ['Graph walk', true],
    cols: ['Service', 'Score', 'Evidence'], grid: '1fr 70px 76px',
    views: {
      Ranked: { rows: [['cartservice', '0.82', ['ev-3', 'lime']], ['redis-cart', '0.57', ['ev-5', 'grey']], ['checkoutservice', '0.31', ['ev-1', 'grey']]], foot: ['frontend', 'checkoutservice', 'cartservice'] },
      Evidence: { cols: ['ID', 'Claim', 'Kept'], grid: '64px 1fr 76px', rows: [[['ev-3', 'lime'], 'cartservice errors rose first', ['cited', 'green']], [['ev-5', 'lime'], 'checkout calls to it failed', ['cited', 'green']], [['no id', 'red'], 'a recent deploy caused this', ['dropped', 'red']]] },
    },
  },
]

function Cell({ v }) {
  if (Array.isArray(v)) return <span className={'peek-badge is-' + v[1]}>{v[0]}</span>
  return <span className={v === '—' ? 'peek-faint' : ''}>{v}</span>
}

function PeekCard({ c, front }) {
  const tabs = Object.keys(c.views)
  const [tab, setTab] = useState(tabs[0])
  const [on, setOn] = useState(c.toggle[1])
  const t = front ? 0 : -1
  const raw = c.views[tab]
  const v = Array.isArray(raw) ? { rows: raw } : raw
  const cols = v.cols || c.cols
  const grid = v.grid || c.grid
  return (
    <div className={'peek-card' + (front ? ' is-front' : '')}>
      <div className="peek-tabs">
        <span className="card-label"><span className={'card-dot ' + c.dot} aria-hidden="true" />{c.label}</span>
        <div className="peek-tablist" role="tablist" aria-label={`${c.label} views`}>
          {tabs.map(x => (
            <button key={x} type="button" role="tab" tabIndex={t} aria-selected={x === tab} className={'peek-tab' + (x === tab ? ' is-active' : '')} onClick={() => setTab(x)}>{x}</button>
          ))}
        </div>
        <button type="button" role="switch" tabIndex={t} aria-checked={on} className={'peek-toggle' + (on ? ' is-on' : '')} onClick={() => setOn(o => !o)}>
          <span className="sync-track" aria-hidden="true"><span className="sync-knob" /></span>{c.toggle[0]}
        </button>
      </div>
      <div className="peek-rows" key={tab}>
        <div className="peek-row peek-head" style={{ gridTemplateColumns: grid }}>{cols.map(h => <span key={h}>{h}</span>)}</div>
        {v.rows.map((row, k) => (
          <div className="peek-row" key={k} style={{ gridTemplateColumns: grid, '--ri': k }}>
            {row.map((x, j) => <Cell key={j} v={x} />)}
          </div>
        ))}
        {v.foot && (
          <div className="peek-foot">
            <span className="peek-foot-label">Walk</span>
            {v.foot.map((x, k) => <span key={x} className={k === v.foot.length - 1 ? 'hit' : ''}>{x}</span>)}
          </div>
        )}
      </div>
    </div>
  )
}

function Collage() {
  const n = CARDS.length
  const { ref, i, setI, setPause } = useCycle(n, 5000)
  const front = (n - 1 + i) % n // starts on the last card (Root cause)
  return (
    <div className="collage" ref={ref} onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)}>
      <div className="collage-stack">
        {CARDS.map((c, k) => {
          const slot = (front - k + n) % n
          return (
            <div key={c.key} className={`card-slot slot-${slot}` + (slot === 0 ? ' is-front' : '')}
              role={slot === 0 ? undefined : 'button'} tabIndex={slot === 0 ? undefined : 0}
              aria-label={slot === 0 ? undefined : `Show ${c.label}`}
              onClick={() => slot !== 0 && setI((k + 1) % n)}
              onKeyDown={e => { if (slot !== 0 && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setI((k + 1) % n) } }}>
              <PeekCard c={c} front={slot === 0} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

const Hl = ({ children, tone = '' }) => <span className={'hl-box ' + tone}><span>{children}</span></span>
const TLink = ({ href, children, className = '' }) => <a href={href} className={'tlink ' + className}>{children}</a>

const ICONS = {
  pulse: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  merge: <><path d="M6 4v5a6 6 0 0 0 6 6h0a6 6 0 0 1 6 6" /><path d="M18 4v5a6 6 0 0 1-6 6" /></>,
  gauge: <><path d="M4 18a8 8 0 1 1 16 0" /><path d="M12 18l4-6" /></>,
  scale: <><path d="M12 4v16M5 20h14M6 8h12" /><path d="M6 8l-3 6h6zM18 8l-3 6h6z" /></>,
  graph: <><rect x="3" y="3" width="6" height="6" /><rect x="15" y="15" width="6" height="6" /><rect x="15" y="3" width="6" height="6" /><path d="M9 6h6M18 9v6" /></>,
  bars: <path d="M5 20V10M10 20V4M15 20v-7M20 20v-4" />,
  check: <><rect x="4" y="4" width="16" height="16" /><path d="M8 12l3 3 5-6" /></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><path d="M4 4l16 16" /></>,
  cpu: <><rect x="6" y="6" width="12" height="12" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
  lock: <><rect x="5" y="11" width="14" height="10" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  list: <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
  api: <path d="M8 6l-6 6 6 6M16 6l6 6-6 6" />,
  plug: <path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4" />,
  box: <><path d="M3 7l9-4 9 4v10l-9 4-9-4z" /><path d="M3 7l9 4 9-4M12 11v10" /></>,
  layers: <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" />,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  code: <path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" />,
  map: <path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15M15 6v15" />,
}
const Icon = ({ name, size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">{ICONS[name]}</svg>
)

/* ───────────────────────── Shared layout ───────────────────────── */

// Infisical-style section label: a thin spacer row, then a mono label with a green tick, ruled top and bottom.
function Label({ id, children, edge }) {
  return (
    <div className="label-bar" id={id}>
      <div className="spacer-row">{edge && <span className={'edge-block ' + edge} aria-hidden="true" />}</div>
      <div className="label-row"><div className="wrap-wide"><span className="label-tick" aria-hidden="true" />{children}</div></div>
    </div>
  )
}

// Headline framed like a selected text box: solid border, square handles, dashed guides running off-screen.
function SelectBox({ children }) {
  return (
    <div className="sbox-wrap">
      <div className="sbox">
        {children}
        <i className="vl" /><i className="vr" />
        <i className="hd tl" /><i className="hd tr" /><i className="hd bl" /><i className="hd br" />
      </div>
    </div>
  )
}

/* ───────────────────────── Nav ───────────────────────── */

const NAV = [
  ['Product', '#product'],
  ['Security', '#security'],
  ['Integrations', '#integrations'],
  ['Quickstart', '#quickstart'],
  ['FAQ', '#faq'],
]

function Nav() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  return (
    <header className={'lnav' + (scrolled ? ' scrolled' : '') + (open ? ' open' : '')}>
      <div className="lnav-inner">
        <a href="#top" className="lnav-brand" aria-label="InfraMind home"><Brand /></a>
        <nav className="lnav-links" aria-label="Sections">
          {NAV.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a href={DOCS} className="menu-only">Docs</a>
        </nav>
        <div className="lnav-right">
          <a href={GITHUB} className="gh-link" aria-label="InfraMind on GitHub"><GitHubIcon /><span>GitHub</span></a>
          <a href="#quickstart" className="btn btn-ink btn-sm">Get started</a>
          <button type="button" className="icon-btn menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square"><path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} /></svg>
          </button>
        </div>
      </div>
    </header>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  return (
    <section id="top" className="hero">
      <PixelField />
      <div className="hero-split wrap-wide">
        <div className="hero-copy" data-reveal>
          <h1 className="hero-h1">Know which service broke,<br /><Hl>the moment</Hl> it breaks.</h1>
          <p className="hero-sub">InfraMind finds the service behind every Kubernetes incident and sends one alert with the evidence.</p>
          <div className="ctas">
            <a href="#quickstart" className="btn btn-ink">Install on your cluster</a>
            <a href={DOCS} className="btn btn-soft">Read the docs</a>
          </div>
        </div>
        <div className="hero-visual" data-reveal><Collage /></div>
      </div>
    </section>
  )
}

/* ───────────────────────── Product intro + product blocks ───────────────────────── */

// "From a flood of signals to one answer", animated: grey signals stream in from the four
// sources, Detect lights up, one yellow incident travels through Group and Rank along the centre
// line, and a single alert comes out. Loops over three example incidents. Example data only.
const SF_W = 1200
const SF_H = 300
const SF_MID = 150
const SF_SRC = [['bars', 'Prometheus'], ['list', 'Loki'], ['graph', 'Jaeger'], ['bolt', 'Alertmanager']]
const SF_Y = [45, 115, 185, 255]
const SF_STAGES = [['pulse', 'Detect', 330], ['merge', 'Group', 520], ['scale', 'Rank', 710]]
const SF_STAGE_W = 130
const SF_CARD_X = 900
const SF_SCENES = [
  ['cartservice', 'Errors rose first, then checkout calls to it failed.'],
  ['redis-cart', 'The pod was killed, then cartservice errors followed.'],
  ['productcatalogservice', 'Calls to it slowed down before the frontend did.'],
]
const SF_MS = [0, 1800, 2600, 3400, 4200, 8200] // flood, detect, group, rank, alert, next

function useSignalLoop() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [shown, setShown] = useState(false)
  const [phase, setPhase] = useState(0)
  const [run, setRun] = useState(0)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') { setShown(true); setVisible(true); return }
    const io = new IntersectionObserver(([e]) => { setVisible(e.isIntersecting); if (e.isIntersecting) setShown(true) }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (reduced) { setPhase(4); return }
    if (!visible) return
    const lead = run === 0 ? 700 : 0
    const timers = SF_MS.slice(1, 5).map((ms, k) => setTimeout(() => setPhase(k + 1), ms + lead))
    timers.push(setTimeout(() => { setPhase(0); setRun(r => r + 1) }, SF_MS[5] + lead))
    return () => timers.forEach(clearTimeout)
  }, [visible, run, reduced])
  return { ref, shown: shown || reduced, reduced, phase, run, scene: SF_SCENES[run % SF_SCENES.length] }
}

// A grey signal that keeps flowing along a path (SMIL, loops on its own).
function Stream({ path, begin, dur = 2.4 }) {
  return (
    <rect className="spacket" width="7" height="7" x="-3.5" y="-3.5" opacity="0">
      <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={path} calcMode="spline" keyTimes="0;1" keySplines=".45 0 .55 1" />
      <animate attributeName="opacity" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1" />
    </rect>
  )
}

const sfX = v => pct(v, SF_W)
const sfY = v => pct(v, SF_H)

function SignalFlow() {
  const { ref, shown, reduced, phase, run, scene } = useSignalLoop()
  const srcPath = y => `M190 ${y} C262 ${y} 258 ${SF_MID} 330 ${SF_MID}`
  const centre = k => SF_STAGES[k][2] + SF_STAGE_W / 2
  const hops = [[centre(0), centre(1)], [centre(1), centre(2)], [centre(2), SF_CARD_X + 6]]
  return (
    <div className={'sflow' + (shown ? ' on' : '') + ' p' + phase} ref={ref}>
      <div className="sflow-stage" role="img" aria-label="Signals from Prometheus, Loki, Jaeger and Alertmanager are detected, grouped and ranked into one alert">
        <svg className="sflines" viewBox={`0 0 ${SF_W} ${SF_H}`} preserveAspectRatio="none" aria-hidden="true">
          {SF_Y.map((y, k) => <path key={k} className="sl draw" style={{ '--i': k }} d={srcPath(y)} />)}
          <path className="sl draw" style={{ '--i': 4 }} d={`M330 ${SF_MID} H${SF_CARD_X}`} />
          {hops.map(([a, b], k) => (
            <path key={`h${run}-${k}`} className={'sl hot' + (phase >= k + 2 ? ' go' : '')} d={`M${a} ${SF_MID} H${b}`} />
          ))}
          {shown && !reduced && SF_Y.flatMap((y, k) => [0, 1, 2].map(j => (
            <Stream key={`${k}-${j}`} path={srcPath(y)} begin={k * 0.35 + j * 0.8} />
          )))}
          {phase >= 2 && phase <= 4 && (
            <Packet key={`p${run}-${phase}`} path={`M${hops[phase - 2][0]} ${SF_MID} H${hops[phase - 2][1]}`} dur={0.7} big />
          )}
        </svg>
        {SF_SRC.map(([ic, label], k) => (
          <span key={label} className="spill src" style={{ left: 0, top: sfY(SF_Y[k]), width: sfX(190), '--i': k }}>
            <Icon name={ic} />{label}<span className="slive" />
          </span>
        ))}
        {SF_STAGES.map(([ic, label, x], k) => (
          <span key={label} className={'spill stage' + (phase >= k + 1 ? ' lit' : '')} style={{ left: sfX(x), top: sfY(SF_MID), width: sfX(SF_STAGE_W), '--i': k + 4 }}>
            <Icon name={ic} />{label}
          </span>
        ))}
        <div className={'salert' + (phase >= 4 ? ' in' : '')} key={`a${run}`} style={{ left: sfX(SF_CARD_X), top: sfY(SF_MID), width: sfX(SF_W - SF_CARD_X) }}>
          <p className="salert-head"><span className="sdot" />1 alert</p>
          <p className="salert-body">Likely root cause: <b className="sroot">{scene[0]}</b>. {scene[1]}</p>
        </div>
      </div>
      <div className="scaps"><span>Many signals in</span><span>Detected, grouped, ranked</span><span>One alert out</span></div>
    </div>
  )
}

function Intro() {
  return (
    <>
      <Label id="product" edge="lime left">Product</Label>
      <section className="intro">
        <SelectBox><h2 className="h2">From a flood of signals to <Hl>one answer,</Hl><br />with the proof behind it.</h2></SelectBox>
        <div className="wrap" data-reveal><SignalFlow /></div>
        <div className="intro-foot" data-reveal>
          <p className="intro-sub">Detection, grouping, root cause ranking and alerting in one open source service you run on your own Kubernetes cluster.</p>
          <a href="#rca" className="btn btn-ink">See how it ranks</a>
        </div>
      </section>
    </>
  )
}

function Win({ title, sub, action, children }) {
  return (
    <div className="win">
      <div className="win-head">
        <div><p className="win-title">{title}</p><p className="win-sub">{sub}</p></div>
        {action && <span className="win-btn">{action}</span>}
      </div>
      {children}
    </div>
  )
}

const Badge = ({ t, c }) => <span className={'peek-badge is-' + c}>{t}</span>

function IncidentsWin() {
  return (
    <Win title="Incidents" sub="Grouped from many signals" action="Acknowledge">
      <div className="wt">
        <div className="wr wh" style={{ '--g': '1.4fr 1fr .8fr .9fr' }}><span>Incident</span><span>Severity</span><span>Services</span><span>Status</span></div>
        <div className="wr" style={{ '--g': '1.4fr 1fr .8fr .9fr' }}><span>checkout path</span><span><Badge t="critical" c="red" /></span><span className="dim">3</span><span><Badge t="open" c="amber" /></span></div>
        <div className="wr" style={{ '--g': '1.4fr 1fr .8fr .9fr' }}><span>frontend burst</span><span className="dim">—</span><span className="dim">—</span><span><Badge t="resolved" c="green" /></span></div>
      </div>
      <div className="wfeed">
        <p className="wfeed-label">Streams</p>
        {['signals', 'incidents', 'graph-updates'].map(s => <p key={s} className="wfeed-row mono"><span className="sq ok" />stream:{s}</p>)}
      </div>
    </Win>
  )
}

function RcaWin() {
  const rows = [['cartservice', '0.82', 2, 'ev-3'], ['redis-cart', '0.57', 3, 'ev-5'], ['checkoutservice', '0.31', 1, 'ev-1']]
  const g = { '--g': '28px 1.6fr .8fr .6fr .8fr' }
  return (
    <Win title="Likely root cause" sub="Incident: checkout path">
      <div className="wt">
        <div className="wr wh" style={g}><span>#</span><span>Service</span><span>Score</span><span>Depth</span><span>Evidence</span></div>
        {rows.map(([s, sc, d, ev], i) => (
          <div className={'wr' + (i === 0 ? ' top' : '')} style={g} key={s}>
            <span className="dim">{i + 1}</span><span>{s}</span><span className="mono">{sc}</span><span className="dim mono">{d}</span>
            <span><span className={'ev mono' + (i === 0 ? ' on' : '')}>{ev}</span></span>
          </div>
        ))}
      </div>
      <div className="wwalk mono">
        <span className="wfeed-label">Walk</span><span>frontend</span><i>→</i><span>checkoutservice</span><i>→</i><span className="hit">cartservice</span>
      </div>
      <div className="wweights mono">
        {[['severity', 45], ['depth', 25], ['onset', 20], ['change', 10]].map(([k, v]) => <span key={k} style={{ '--w': `${v}%` }}><b>{v}</b>{k}</span>)}
      </div>
    </Win>
  )
}

function AlertWin() {
  return (
    <Win title="Alert · checkout path" sub="Critical · 3 services" action="Resolve">
      <div className="wsum">
        <p className="wfeed-label">Summary</p>
        <p className="wsum-text">cartservice errors rose first <span className="cite">ev-3</span>, then checkout calls to it failed <span className="cite">ev-5</span>.</p>
      </div>
      <div className="wclaims">
        <p className="wclaim"><span className="ok-mark">✓</span>cartservice errors rose first<span className="cite">ev-3</span></p>
        <p className="wclaim"><span className="ok-mark">✓</span>Checkout calls to it failed<span className="cite">ev-5</span></p>
        <p className="wclaim bad"><span className="no-mark">✕</span>A recent deploy caused this<span className="cite missing">no id</span></p>
      </div>
      <div className="wfeed row">
        <p className="wfeed-label">Sent to</p>
        <p className="wfeed-row"><span className="sq ok" />Console</p>
        <p className="wfeed-row"><span className="sq ok" />Webhook</p>
        <p className="wfeed-row dim"><span className="sq soon" />Slack · soon</p>
      </div>
    </Win>
  )
}

const PRODUCTS = [
  {
    id: 'detect', title: 'Detection & Grouping', tone: 'lime',
    body: 'Spot what looks abnormal across metrics, logs, traces and alerts, then merge related problems into one incident.',
    cta: ['Explore detection', 'detection'],
    features: [
      ['pulse', 'Anomaly detection', 'Spot what looks abnormal in metrics, logs, traces and alerts.', 'See Detection', 'detection'],
      ['merge', 'Incident grouping', 'Related problems merge into one incident and one alert.', 'See Grouping', 'correlation'],
      ['gauge', 'Watches itself', 'Eight health metrics and two ready-made Grafana dashboards.', 'See Packaging', 'packaging'],
    ],
    win: <IncidentsWin />,
  },
  {
    id: 'rca', title: 'Root Cause Ranking', tone: 'yellow', flip: true,
    body: 'A fixed, repeatable scoring formula walks the call graph and ranks the service most likely to have caused the incident.',
    cta: ['Explore root cause', 'rca'],
    features: [
      ['scale', 'Same answer every time', 'A fixed scoring formula ranks the suspects. No randomness.', 'See the formula', 'rca'],
      ['graph', 'Follow the calls', 'Failures spread from callee to caller, so it walks the call graph.', 'See the graph walk', 'rca'],
      ['bars', 'Four weighted signals', 'Severity, call depth, onset and recent deploys or config changes, with fixed weights.', 'See the weights', 'rca'],
    ],
    win: <RcaWin />,
  },
  {
    id: 'alerts', title: 'Explained Alerts', tone: 'peach',
    body: 'Each alert names the likely cause, the services affected and the evidence behind it. The LLM only explains.',
    cta: ['Explore alerting', 'alerting'],
    features: [
      ['check', 'Proof for every claim', 'The LLM only explains. Each claim must cite evidence.', 'See the explainer', 'alerting'],
      ['eye', 'Redacted first', 'Secrets, tokens and emails are stripped before any LLM call.', 'See redaction', 'alerting'],
      ['cpu', 'Any OpenAI-compatible LLM', 'Groq by default. No key or a failed call gives a plain template summary.', 'See LLM setup', 'alerting'],
    ],
    win: <AlertWin />,
  },
]

function Product({ p }) {
  return (
    <section id={p.id} className={'prod tone-' + p.tone + (p.flip ? ' flip' : '')}>
      <div className="wrap">
        <div className="prod-head" data-reveal>
          <div>
            <h3 className="prod-title"><Hl tone={p.tone}>{p.title}</Hl></h3>
            <p className="prod-body">{p.body}</p>
          </div>
          <a href={`${DOCS}#${p.cta[1]}`} className="btn btn-soft">{p.cta[0]}</a>
        </div>
        <div className="prod-box" data-reveal>
          <div className="prod-feats">
            {p.features.map(([ic, label, text, link, doc]) => (
              <div className="feat" key={label}>
                <p className="feat-label mono"><Icon name={ic} />{label}</p>
                <p className="feat-text">{text}</p>
                <TLink href={`${DOCS}#${doc}`} className={'tone-ink'}>{link}</TLink>
              </div>
            ))}
          </div>
          <div className={'prod-art grain art-' + p.tone}>{p.win}</div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Security (dark band) ───────────────────────── */

// Square "pixels" stepping off the edge of the dark band.
function PixelSteps({ at }) {
  // [x, y, kind]: d = dark square, l = light square cut into the band
  const cells = at === 'top'
    ? [[0, 0, 'd'], [2, 0, 'd'], [0, 1, 'd'], [1, 1, 'd'], [3, 1, 'd'], [4, 1, 'd'], [5, 1, 'd'], [7, 2, 'l']]
    : [[1, 0, 'l'], [0, 1, 'd'], [2, 1, 'd'], [3, 1, 'd'], [3, 2, 'd']]
  return (
    <div className={'psteps ' + at} aria-hidden="true">
      {cells.map(([x, y, k], i) => <span key={i} className={k} style={{ '--x': x, '--y': y }} />)}
    </div>
  )
}

// The request path, looped like infisical.com's broker flow: an alert arrives in the alert feed, InfraMind
// reads through read-only access and redaction (every call logged), the data sources light up, and the
// answer comes back as one alert. All messages are example data; there is no chat integration yet.
const FLOW_SCENES = [
  {
    ch: 'checkout', time: '10:42 AM', alert: 'Error rate on checkoutservice is over its threshold.',
    answer: <>Likely root cause: <b>cartservice</b>. Its errors rose first <span className="cite">ev-3</span>, then checkout calls to it failed <span className="cite">ev-5</span>.</>,
    dests: [['bars', 'Prometheus'], ['graph', 'Jaeger'], ['cpu', 'Groq']],
  },
  {
    ch: 'cart', time: '2:07 PM', alert: 'redis-cart pod restarted.',
    answer: <>Likely root cause: <b>redis-cart</b>. The pod was killed <span className="cite">ev-2</span>, then cartservice errors followed <span className="cite">ev-4</span>.</>,
    dests: [['box', 'Kubernetes'], ['list', 'Loki'], ['cpu', 'Groq']],
  },
  {
    ch: 'payments', time: '4:53 PM', alert: '5xx responses rising on paymentservice.',
    answer: <>No LLM key set, so this is the template summary: top suspect <b>paymentservice</b>, with its evidence attached.</>,
    dests: [['bars', 'Prometheus'], ['list', 'Loki'], ['graph', 'Jaeger']],
  },
]
const DEST_Y = [86, 146, 206]
const STEPS_MS = [0, 500, 1900, 2900, 6600] // message, thinking + request, sources lit, answer, next scene

function useFlowLoop() {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  const [visible, setVisible] = useState(false)
  const [scene, setScene] = useState(0)
  const [phase, setPhase] = useState(0)
  const [run, setRun] = useState(0)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') { setShown(true); return }
    const io = new IntersectionObserver(([e]) => { setVisible(e.isIntersecting); if (e.isIntersecting) setShown(true) }, { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (reduced) { setPhase(3); return }
    if (!visible) return
    const timers = STEPS_MS.slice(1, 4).map((ms, k) => setTimeout(() => setPhase(k + 1), ms + (run === 0 ? 700 : 0)))
    timers.push(setTimeout(() => { setPhase(0); setScene(v => (v + 1) % FLOW_SCENES.length); setRun(r => r + 1) }, STEPS_MS[4] + (run === 0 ? 700 : 0)))
    return () => timers.forEach(clearTimeout)
  }, [visible, run, reduced])
  return { ref, shown: shown || reduced, scene, phase, run }
}

// A small square that runs along an SVG path once (SMIL motion, started on mount).
function Packet({ path, delay = 0, grey = false, dur = 1.3, big = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const g = ref.current
    if (!g) return
    const t = setTimeout(() => g.querySelectorAll('animate, animateMotion').forEach(a => a.beginElement && a.beginElement()), delay)
    return () => clearTimeout(t)
  }, [delay])
  return (
    <g ref={ref}>
      <rect className={'fpacket' + (grey ? ' grey' : '') + (big ? ' big' : '')} width={big ? 12 : 8} height={big ? 12 : 8} x={big ? -6 : -4} y={big ? -6 : -4} opacity="0">
        <animateMotion dur={`${dur}s`} begin="indefinite" fill="freeze" path={path} calcMode="spline" keyTimes="0;1" keySplines=".5 0 .3 1" />
        <animate attributeName="opacity" dur={`${dur}s`} begin="indefinite" fill="freeze" values="1;1;0" keyTimes="0;.9;1" />
      </rect>
    </g>
  )
}

const pct = (v, of) => `${(v / of) * 100}%`

function FlowPill({ x, y, w, icon, label, tone = '', i = 0 }) {
  return (
    <span className={'fpill ' + tone} style={{ left: pct(x, 1200), top: pct(y, 330), width: pct(w, 1200), '--i': i }}>
      <Icon name={icon} />{label}
    </span>
  )
}

function FlowCheck({ x, label, below = true, delay }) {
  return (
    <g className="fcheck" style={{ '--pd': `${delay}ms` }}>
      <rect x={x - 7} y={13} width="14" height="14" />
      <path d={`M${x - 4} 20 l3 3 l5 -6`} />
      <text x={below ? x : x + 14} y={below ? 52 : 24} textAnchor={below ? 'middle' : 'start'}>{label}</text>
    </g>
  )
}

function BrokerFlow() {
  const { ref, shown, scene, phase, run } = useFlowLoop()
  const s = FLOW_SCENES[scene]
  return (
    <div className={'bflow' + (shown ? ' on' : '') + ' p' + phase} ref={ref}>
      <div className="bflow-stage">
        <div className="fcard">
          <div className="fcard-head"><span className="dim">Alerts ·</span><span className="fcard-ch" key={s.ch}>{s.ch}</span></div>
          <div className="fcard-body" key={run}>
            <div className="fmsg">
              <span className="fava am" aria-hidden="true"><Icon name="bolt" size={16} /></span>
              <div>
                <p className="fmeta"><b>Alertmanager</b><span className="dim">{s.time}</span></p>
                <p className="ftext">{s.alert}</p>
              </div>
            </div>
            <div className={'fmsg reply' + (phase >= 1 ? ' in' : '')}>
              <span className="fava im" aria-hidden="true"><Logo size={36} /></span>
              <div>
                <p className="fmeta"><b>InfraMind</b><span className="fapp">App</span><span className="dim">{s.time}</span></p>
                <p className="ftext swap">
                  <span className={'fthink' + (phase >= 3 ? ' out' : '')}>Thinking...</span>
                  <span className={'fanswer' + (phase >= 3 ? ' in' : '')}>{s.answer}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <svg className="flines" viewBox="0 0 1200 330" aria-hidden="true">
          <path className="fl draw" style={{ '--i': 0 }} d="M380 20 H930" />
          <path className="fl dash draw" style={{ '--i': 2 }} d="M725 36 V122" />
          <path className="fl draw" style={{ '--i': 3 }} d={`M930 20 V${DEST_Y[2]} M930 ${DEST_Y[0]} H1045 M930 ${DEST_Y[1]} H1045 M930 ${DEST_Y[2]} H1045`} />
          <path className="fl draw" style={{ '--i': 4 }} d={`M930 ${DEST_Y[2]} V300 H190 V244`} />
          <path className={'fl ret' + (phase >= 3 ? ' go' : '')} key={`r${run}`} d={`M930 ${DEST_Y[2]} V300 H190 V244`} />
          <path className="farrow" d="M184 252 L190 243 L196 252" />
          {phase >= 1 && phase < 3 && DEST_Y.map((y, k) => (
            <Packet key={`${run}-${k}`} path={`M380 20 H930 V${y} H1045`} delay={k * 160} />
          ))}
          {phase >= 1 && (
            <g key={`c${run}`}>
              <FlowCheck x={625} label="read-only" delay={560} />
              <FlowCheck x={830} label="secrets stripped" delay={880} />
              <FlowCheck x={930} label="access granted" below={false} delay={1200} />
            </g>
          )}
          {phase < 1 && (
            <g className="fchecks-idle">
              <FlowCheck x={625} label="read-only" delay={0} />
              <FlowCheck x={830} label="secrets stripped" delay={0} />
              <FlowCheck x={930} label="access granted" below={false} delay={0} />
            </g>
          )}
        </svg>

        <FlowPill x={440} y={4} w={150} icon="box" label="InfraMind" i={1} />
        <FlowPill x={660} y={4} w={130} icon="eye" label="Redaction" i={2} />
        <FlowPill x={660} y={122} w={130} icon="list" label="Audit log" tone={'yellow' + (phase >= 1 && phase < 3 ? ' pulse' : '')} i={3} />
        {s.dests.map(([ic, label], k) => (
          <FlowPill key={k} x={1045} y={DEST_Y[k] - 16} w={150} icon={ic} label={<span className="fdest-label" key={label}>{label}</span>}
            tone={'dest' + (phase >= 2 ? ' lit' : '')} i={4 + k} />
        ))}
      </div>
    </div>
  )
}

function Security() {
  return (
    <section id="security" className="dark">
      <PixelSteps at="top" />
      <div className="wrap-wide">
        <div className="dark-head" data-reveal>
          <h2 className="h2">Looks at everything. Touches nothing.<br /><span className="dim">Read-only access to your cluster, nothing more.</span></h2>
          <a href={`${DOCS}#architecture`} className="btn btn-white">Read the design</a>
        </div>
        <BrokerFlow />
        <div className="dark-feats" data-reveal>
          {[
            ['lock', 'Read-only access', 'Only get, list and watch. It never changes your cluster.'],
            ['eye', 'Redacted first', 'Secrets, tokens and emails are stripped before any LLM call.'],
            ['list', 'Full audit log', 'Every LLM call, alert, ack and resolve is recorded.'],
          ].map(([ic, t, d]) => (
            <div key={t}>
              <h3><Icon name={ic} size={16} />{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
      <PixelSteps at="bottom" />
    </section>
  )
}

/* ───────────────────────── Integrations ───────────────────────── */

const TOOLS = {
  k8s: ['Kubernetes', 'Ku'], prom: ['Prometheus', 'Pr'], am: ['Alertmanager', 'Am'], loki: ['Loki', 'Lo'],
  jaeger: ['Jaeger', 'Ja'], graf: ['Grafana', 'Gr'], helm: ['Helm', 'He'], redis: ['Redis', 'Re'],
  pg: ['PostgreSQL', 'Pg'], groq: ['Groq', 'Gq'], ollama: ['Ollama', 'Ol'], oai: ['OpenAI-compatible', 'AI'],
}
// 6 × 5 board: tools in the middle, faint placeholder squares around them.
const BOARD = [
  '.', 'dots', 'dots', '.', '.', '.',
  '.', 'silver', 'prom', 'k8s', 'dots', 'dots',
  'silver', 'loki', 'jaeger', 'am', 'graf', 'dots',
  'dots', 'helm', 'redis', 'pg', 'groq', 'dots',
  'dots', 'dots', 'ollama', 'oai', 'silver', 'silver',
]

function Integrations() {
  return (
    <>
      <Label id="integrations">Integrations</Label>
      <section className="integ">
        <div className="integ-frame grain grain-grey">
          <div className="integ-box" data-reveal>
            <div className="integ-grid">
              {BOARD.map((k, i) => TOOLS[k]
                ? <div key={i} className={'tool t-' + k} title={TOOLS[k][0]}><span className="tool-mono mono">{TOOLS[k][1]}</span><span className="tool-name">{TOOLS[k][0]}</span></div>
                : <div key={i} className={'tool-ph ' + (k === '.' ? 'none' : k)} aria-hidden="true" />)}
            </div>
            <div className="integ-copy">
              <p className="eyebrow"><Icon name="plug" />Integrations</p>
              <h2 className="h2">Works with<br /><Hl>your stack.</Hl></h2>
              <p className="integ-sub">Reads the metrics, logs, traces and alerts you already collect, and writes summaries with any OpenAI-compatible LLM.</p>
              <TLink href={`${DOCS}#ingestion`} className="green">How data comes in</TLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/* ───────────────────────── Open source (numbers) ───────────────────────── */

// Dot field shaped like a valley: many signals on both sides, narrowing to one point.
function DotWave() {
  const cols = 113, rows = 28, s = 10
  const r = rng(9)
  const dots = []
  for (let c = 0; c < cols; c++) {
    const x = c / (cols - 1)
    const h = 9 + 13 * Math.pow(Math.abs(x - 0.52) * 2, 1.3) + Math.sin(c / 5) * 0.8
    for (let y = 0; y < rows; y++) {
      const fromBottom = rows - y
      if (fromBottom > h + 2.5) continue
      const top = fromBottom > h - 1
      const density = Math.min(1, 0.35 + (h - fromBottom) / 9)
      if (!top && r() > density) continue
      if (top && r() > 0.45) continue
      dots.push(<rect key={`${c}-${y}`} x={c * s} y={y * s} width={top ? 5 : 4} height={top ? 5 : 4} className={top ? 'dw-hot' : fromBottom < 6 ? 'dw-deep' : 'dw'}
        style={top ? { animationDelay: `${(-r() * 6).toFixed(2)}s`, animationDuration: `${(3.5 + r() * 3).toFixed(2)}s` } : undefined} />)
    }
  }
  return <svg className="dotwave" viewBox={`0 0 ${cols * s} ${rows * s}`} preserveAspectRatio="none" aria-hidden="true">{dots}</svg>
}

function Numbers() {
  const cells = [
    ['bolt', 'Right first in 92.6%', 'The faulty service ranked first in 25 of 27 test faults.'],
    ['layers', 'Top three, every time', 'The faulty service was in the top three in 27 of 27.'],
    ['pulse', '15 s to detect', 'Median time from the fault to the incident.'],
    ['code', 'Free and open source', 'MIT licensed. Four pods, one Helm chart.'],
  ]
  return (
    <>
      <Label id="numbers" edge="lime right">Results</Label>
      <section className="nums">
        <div className="wrap">
          <div className="split-head" data-reveal>
            <div>
              <p className="eyebrow"><Icon name="map" />Measured on a fault injection benchmark</p>
              <h2 className="h2">Tested by <Hl>breaking things</Hl><br />on purpose.</h2>
            </div>
            <a href={GITHUB} className="btn btn-ink">View on GitHub</a>
          </div>
          <div data-reveal><DotWave /></div>
          <div className="cells4" data-reveal>
            {cells.map(([ic, t, d]) => (
              <div className="cell" key={t}>
                <h3><Icon name={ic} size={16} /><span>{t}</span></h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/* ───────────────────────── Quickstart (story cards) ───────────────────────── */

function Quickstart() {
  const steps = [
    ['Get the chart', 'git clone https://github.com/rifatbond007/inframind-core', 'Clone the repo for the Helm chart. The image is already public on GHCR.'],
    ['Point it at your stack', 'helm install inframind inframind-core/deploy/helm/inframind --set image.tag=dev -f my-values.yaml', 'Put your Prometheus, Loki, Jaeger, Redis and Postgres addresses in my-values.yaml, then install.'],
    ['See incidents', 'kubectl port-forward svc/inframind-api 8080', 'Open localhost:8080/incidents. Only want to try it? make up starts a local test cluster.'],
  ]
  return (
    <>
      <Label id="quickstart">Quickstart</Label>
      <section className="qs">
        <div className="wrap">
          <div className="split-head" data-reveal>
            <h2 className="h2">On your cluster in <Hl>three</Hl> steps.</h2>
            <a href={`${DOCS}#packaging`} className="btn btn-ink">Full setup guide</a>
          </div>
          <div className="stories" data-reveal>
            {steps.map(([t, cmd, d], i) => (
              <article className={'story grain s' + i} key={cmd}>
                <p className="story-q">{d}</p>
                <div className="story-foot">
                  <p className="story-who">Step 0{i + 1}<span>{t}</span></p>
                  <Command text={cmd} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/* ───────────────────────── Roadmap ───────────────────────── */

function Roadmap() {
  const cols = [
    ['Shipped', 'built', ['Anomaly detection', 'Incident grouping', 'Root cause ranking', 'LLM summaries with evidence', 'Alerts and incident API', 'Kubernetes change tracking', 'Benchmark results', 'Grafana dashboards', 'Public Docker image']],
    ['In progress', 'changed', ['Helm install on other clusters', 'Network and stress faults', 'Research paper']],
    ['Next', 'planned', ['Slack and email alerts', 'Measuring alert reduction']],
  ]
  return (
    <>
      <Label id="roadmap">Roadmap</Label>
      <section className="road">
        <div className="wrap">
          <div className="split-head" data-reveal>
            <h2 className="h2">Shipping <Hl>in the open.</Hl></h2>
            <a href={`${DOCS}#evaluation`} className="btn btn-ink">See the evaluation</a>
          </div>
          <div className="cells3" data-reveal>
            {cols.map(([h, s, items]) => (
              <div className="cell" key={h}>
                <h3><span className={'sq ' + s} /><span>{h}</span><em className="mono">{items.length}</em></h3>
                <ul>{items.map(it => <li key={it}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/* ───────────────────────── FAQ (community-style cards) ───────────────────────── */

const FAQ = [
  ['Does the AI decide the root cause?', 'No. A fixed, repeatable ranking picks it. The LLM only writes the summary, and every claim must cite evidence.'],
  ['Do I need an LLM API key?', 'No. Without one the alert carries a plain template summary. With a key (Groq by default, or any OpenAI-compatible API) the LLM writes it. A local Ollama fallback can be switched on.'],
  ['What access does it need?', 'Read-only access to your cluster, plus your Prometheus, Loki and Jaeger.'],
  ['Can I run it on my own cluster?', 'Yes. Install the Helm chart and point it at your Prometheus, Loki, Jaeger, Redis and Postgres. It asks only for read-only access and runs as four pods. Installing on clusters other than our test cluster is new, so please tell us how it goes.'],
  ['Has it been tested on real failures?', 'Yes. We broke real services on purpose (killed pods and containers, broke configurations) and scored InfraMind against five other methods. On the final test set it detected every fault, with a median of 15 s, and named the faulty service first in 25 of 27 cases. The best other method got 14 of 27.'],
  ['Is it production-ready?', 'It is a preview. It has been proven on a test cluster with a demo shop; we recommend starting on a staging cluster.'],
  ['What do I need to run it?', 'A Kubernetes cluster with Prometheus, Loki and Jaeger, plus a Redis and a PostgreSQL that InfraMind can reach. InfraMind itself runs as four pods.'],
  ['Does my data leave the cluster?', 'Only if you add an LLM key: then each incident\'s evidence is sent to that LLM, with secrets and emails stripped first. Alerts go only to the console or the webhook you set up.'],
  ['Is it free?', 'Yes. It is open source under the MIT license.'],
]

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <Label id="faq">FAQ</Label>
      <section className="faqx">
        <div className="wrap faq-grid">
          <div className="faq-side" data-reveal>
            <p className="eyebrow"><Icon name="list" />Before you install</p>
            <h2 className="h2">Questions, <Hl>answered.</Hl></h2>
            <p className="faq-lead">What teams ask before they install InfraMind. Anything else is in the docs, or ask us on GitHub.</p>
            <div className="faq-links">
              <a href={DOCS} className="btn btn-ink">Read the docs</a>
              <a href={`${GITHUB}/issues`} className="btn btn-soft">Ask on GitHub</a>
            </div>
          </div>
          <div className="faq-list" data-reveal>
            {FAQ.map(([q, a], i) => {
              const isOpen = open === i
              return (
                <div className={'faq-item' + (isOpen ? ' open' : '')} key={q}>
                  <button type="button" className="faq-q" aria-expanded={isOpen} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="faq-n mono">{String(i + 1).padStart(2, '0')}</span>
                    <span className="faq-qt">{q}</span>
                    <span className="faq-pm" aria-hidden="true" />
                  </button>
                  <div className="faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                    <div><p>{a}</p></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

/* ───────────────────────── Closing + footer ───────────────────────── */

function Closing() {
  return (
    <>
      <div className="rule-gap" aria-hidden="true"><span /><span /></div>
      <section className="cta">
        <div className="cta-panel grain" data-reveal>
          <h2 className="cta-h">Run InfraMind on<br />your cluster, for free.</h2>
          <div className="ctas center">
            <a href="#quickstart" className="btn btn-ink">Get started</a>
            <TLink href={DOCS} className="on-lime">Read the docs</TLink>
          </div>
        </div>
      </section>
    </>
  )
}

function Footer({ theme, setTheme }) {
  const cols = [
    ['Product', [['Detection', '#detect'], ['Root cause', '#rca'], ['Alerts', '#alerts'], ['Security', '#security'], ['Integrations', '#integrations']]],
    ['Get started', [['Quickstart', '#quickstart'], ['Roadmap', '#roadmap'], ['FAQ', '#faq'], ['GitHub', GITHUB]]],
    ['Docs', [['Architecture', 'architecture'], ['Detection', 'detection'], ['Root cause', 'rca'], ['Alerting', 'alerting'], ['Deployment', 'packaging']]],
    ['Project', [['System design', 'overview'], ['Evaluation', 'evaluation'], ['Decisions', 'decisions'], ['Glossary', 'glossary']]],
  ]
  return (
    <footer className="foot">
      <div className="wrap-wide foot-grid">
        <a href="#top" className="lnav-brand"><Brand /></a>
        {cols.map(([h, links]) => (
          <div className="foot-col" key={h}>
            <p className="foot-h mono">{h}</p>
            {links.map(([l, id]) => <a key={l} href={id.startsWith('#') || id.startsWith('http') ? id : `${DOCS}#${id}`}>{l}</a>)}
          </div>
        ))}
      </div>
      <div className="foot-bar">
        <div className="wrap-wide foot-bar-in">
          <span className="mono foot-copy">© 2026 InfraMind</span>
          <span className="foot-mid">Preview · updated {STATUS_DATE}</span>
          <span className="foot-links"><a href={GITHUB}>MIT License</a><a href={DOCS}>Docs</a><a href={GITHUB}>GitHub</a></span>
          <ThemeIconButton theme={theme} setTheme={setTheme} />
        </div>
      </div>
    </footer>
  )
}

export default function Landing() {
  const [theme, setTheme] = useTheme()
  useReveal()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        {PRODUCTS.map(p => <Product key={p.id} p={p} />)}
        <Security />
        <Integrations />
        <Numbers />
        <Quickstart />
        <Roadmap />
        <Faq />
        <Closing />
      </main>
      <Footer theme={theme} setTheme={setTheme} />
    </>
  )
}
