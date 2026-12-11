import { Pill, Table, Details, OriginalFigure, Hl } from './ui.jsx'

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
  ['P7', 'Evaluation (final results)', 'built'],
  ['P8', 'Packaging (Helm)', 'built'],
  ['P9', 'Paper (results drafted)', 'changed'],
]

export default function Hero() {
  return (
    <section id="overview">
      <div className="hero">
        <span className="draft-badge"><span className="dot built" aria-hidden="true" />Build status · 11 Dec 2026</span>
        <h1>InfraMind <Hl>system design</Hl></h1>
        <p className="tagline">How InfraMind finds the service that broke a Kubernetes app, and how well it does it.</p>
        <p className="hero-goal">When something breaks, InfraMind says <strong>which service caused it</strong>, shows the evidence, and sends <strong>one</strong> alert instead of many.</p>
        <div className="hero-stats">
          <div className="stat"><strong>11 / 12</strong>phases built</div>
          <div className="stat"><strong>1115</strong>tests</div>
          <div className="stat"><strong>92.6%</strong>faulty service ranked first<br/>(final test, 25 of 27)</div>
          <div className="stat"><strong>15 s</strong>median time to detect<br/>(final test; goal &lt; 60 s)</div>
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
        <b>Final results are in (7 Dec).</b> All 13 runnable scenarios are recorded (5 runs each), plus a 45 minute fault-free run. The test set was scored once, after everything was frozen.
        <br /><b>Still to do:</b> the rest of the paper, the stress and network faults, and installing on clusters other than our test cluster.
      </div>

      <h3 className="h3">Goals vs. what we have today</h3>
      <Table
        head={['Goal', 'Target', 'Today']}
        className="targets"
        rows={[
          ['Time to detect', '< 60 s', <><Pill status="built">Final test</Pill> 15 s median</>],
          ['Faults detected (recall)', '≥ 70%', <><Pill status="built">Final test</Pill> 27 of 27</>],
          ['Alert precision', '≥ 75%', <Pill status="planned">Not measured</Pill>],
          ['Fewer alerts than raw', '≥ 40% fewer', <><Pill status="changed">Unit test only</Pill> 6 → 1</>],
          ['Right root cause (top-1 / top-3)', '≥ 60% / ≥ 75%', <><Pill status="built">Final test</Pill> 92.6% · 100%</>],
          ['False alarms', '—', <><Pill status="built">45 min fault-free run</Pill> 1 (1.33 per hour)</>],
          ['Fault scenarios', '≥ 12', <><Pill status="built">13 scored</Pill> 7 tuning + 6 test</>],
        ]}
      />
      <p className="note">"Final test" numbers come from the 6 held-out test scenarios, scored once after all tuning was done. The best other method ranked the faulty service first in 14 of 27.</p>

      <Details title="Scope and team">
        <ul>
          <li>Kubernetes only. Tested on a local cluster running Google's Online Boutique demo shop (10 services and Redis); the Helm chart installs it on any cluster.</li>
          <li>Out of scope: cloud, VMs, Datadog/PagerDuty, auto-fixing, production scale.</li>
          <li>The LLM only writes the explanation. It never picks the root cause (D1).</li>
        </ul>
        <p>Team: Md. Rifat Hossain, Abdullah All Moneem, Rayhan Islam Prome. BSc capstone, BAIUST CSE. Supervisor: Golam Moktader Nayeem.</p>
        <OriginalFigure src="/assets/Pasted%20image.png" label="InfraMind as a layer above existing observability tools" />
      </Details>
    </section>
  )
}
