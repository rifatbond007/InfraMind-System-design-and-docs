import { Pill, Table, Details, OriginalFigure } from './ui.jsx'

const phases = [
  ['P0', 'Repo & tooling', 'built'],
  ['P1', 'Testbed', 'built'],
  ['P2', 'Signal schema + bus', 'built'],
  ['P3', 'Ingestion', 'built'],
  ['P4', 'Detection', 'built'],
  ['P4b', 'Correlation', 'built'],
  ['P5', 'RCA', 'built'],
  ['P5b', 'LLM explainer', 'built'],
  ['P6', 'Alerting + storage + API', 'built'],
  ['P7', 'Evaluation (recording started)', 'changed'],
  ['P8', 'Packaging (Helm)', 'built'],
  ['P9', 'Paper', 'planned'],
]

export default function Hero() {
  return (
    <section id="overview">
      <div className="hero">
        <div className="hero-box">
          <span className="draft-badge">Build status · 16 Nov 2026</span>
          <h1>InfraMind</h1>
          <span className="stripe"></span>
          <p className="tagline">Finds the root cause of faults in Kubernetes apps.</p>
          <p className="hero-goal">When something breaks, InfraMind says <strong>which service caused it</strong>, shows the evidence, and sends <strong>one</strong> alert instead of many.</p>
        </div>
        <div className="hero-stats">
          <div className="stat"><strong>11 / 12</strong>phases built</div>
          <div className="stat"><strong>1016</strong>tests passing</div>
          <div className="stat"><strong>1.5 s</strong>to detect a pod kill<br/>(dev runs; goal &lt; 60 s)</div>
          <div className="stat"><strong>2 / 13</strong>scenarios recorded</div>
        </div>
      </div>

      <h3 className="h3">Progress by phase</h3>
      <ol className="phases">
        {phases.map(([id, name, s]) => (
          <li key={id} className={'phase ' + s}>
            <span className="phase-id">{id}</span>
            <span className="phase-name">{name}</span>
          </li>
        ))}
      </ol>

      <div className="callout built">
        <b>Real faults recorded (16 Nov).</b> Chaos Mesh now kills pods and containers on the test cluster, and every fault is checked before it is recorded. Two scenarios have 5 clean runs each.
        <br /><b>Still to do:</b> record the other 11 scenarios, a fault-free run, then the final results and the paper.
      </div>

      <h3 className="h3">Goals vs. what we have today</h3>
      <Table
        head={['Goal', 'Target', 'Today']}
        className="targets"
        rows={[
          ['Time to detect', '< 60 s', <><Pill status="changed">Dev runs</Pill> 0.6–2.4 s</>],
          ['Alert precision / recall', '≥ 75% / ≥ 70%', <Pill status="planned">Not measured</Pill>],
          ['Fewer alerts than raw', '≥ 40% fewer', <><Pill status="changed">Unit test</Pill> 6 → 1</>],
          ['Right root cause (top-1 / top-3)', '≥ 60% / ≥ 75%', <><Pill status="changed">Dev runs, 2 scenarios</Pill> 7/9 · 9/9</>],
          ['Fault scenarios', '≥ 12', <><Pill status="changed">20 written, 13 can run</Pill></>],
        ]}
      />
      <p className="note">"Test run" and "dev runs" numbers come from development checks and the tuning (dev) scenarios, not from the final evaluation.</p>

      <Details title="Scope and team">
        <ul>
          <li>Kubernetes only, on a local test cluster running Google's Online Boutique demo shop (11 services).</li>
          <li>Out of scope: cloud, VMs, Datadog/PagerDuty, auto-fixing, production scale.</li>
          <li>The LLM only writes the explanation. It never picks the root cause (D1).</li>
        </ul>
        <p>Team: Md. Rifat Hossain, Abdullah All Moneem, Rayhan Islam Prome. BSc capstone, BAIUST CSE. Supervisor: Golam Moktader Nayeem.</p>
        <OriginalFigure src="/assets/Pasted%20image.png" label="InfraMind as a layer above existing observability tools" />
      </Details>
    </section>
  )
}
