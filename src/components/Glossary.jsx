const terms = [
  ['RCA', 'Root cause analysis: finding the service that caused a fault.'],
  ['Signal', 'One reading: a metric, log line, trace or alert.'],
  ['Anomaly', 'A signal that looks unusual.'],
  ['Incident', 'A group of related anomalies — one problem.'],
  ['Evidence', 'The data that backs up a root-cause guess.'],
  ['Baseline', 'A simple method we compare against.'],
  ['Ablation', 'The system with one part turned off, to see what that part adds.'],
  ['Replay', 'Feeding recorded data back in; gives the same result every time.'],
  ['kind', 'A small Kubernetes cluster running on a laptop.'],
  ['AC@1 / AC@3', 'How often the faulty service is ranked first, or in the top three.'],
  ['Soak run', 'A long recording with no fault, used to count false alarms.'],
]

export default function Glossary() {
  return (
    <section id="glossary">
      <div className="sec-label"><span className="sec-tick" aria-hidden="true" />Reference</div>
      <h2 className="section-title">Glossary</h2>
      <dl className="glossary">
        {terms.map(([t, d]) => (
          <div className="glossary-item" key={t}>
            <dt>{t}</dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
      <p className="note sources">Sources: <code>infraMind/</code> at branch <code>dev-rifat</code> (CLAUDE.md, docs/decision-tree.md, docs/PROGRESS.md, design specs, src/, testbed/) and the original PRD v1.1. Status as of 11 Dec 2026.</p>
    </section>
  )
}
