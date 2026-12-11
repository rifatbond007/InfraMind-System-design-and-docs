import { Section } from './ui.jsx'

const items = [
  { id: 'D5', ask: 'Use Online Boutique instead of Sock Shop.', why: 'Boutique has better tracing. Already built on it.' },
  { id: 'D6', ask: 'Run each scenario 5 times (not 3), plus a fault-free run.', why: 'Gives averages with confidence intervals and a false-alarm rate.' },
  { id: 'D7', ask: 'Compare against 6 simple baselines.', why: 'Makes the result harder to dismiss.' },
  { id: 'NFR', ask: 'Report measured throughput instead of fixed targets.', why: 'Everything runs on one 7 GiB laptop.' },
  { id: 'D2', ask: 'Search from the failing service toward the services it calls.', why: '"Upstream" in the proposal was ambiguous.' },
  { id: 'Timeline', ask: 'Give the paper (P9) 3–4 weeks.', why: 'The old timeline was written before the build.' },
  { id: 'D2 (library)', ask: 'Accept our own graph code instead of NetworkX.', why: 'The code never used NetworkX.' },
]

export default function Decide() {
  return (
    <Section
      id="decide"
      eyebrow="For the supervisor"
      title="Needs your decision"
      tags={[['changed', `${items.length} open`]]}
      summary="Changes from the July 2026 proposal that still wait on your approval. D22, D30 and D31 were signed off on 7 Dec."
    >
      <div className="asks">
        {items.map(i => (
          <div className="ask" key={i.id}>
            <span className="ask-id">{i.id}</span>
            <div className="ask-body">
              <p className="ask-q">{i.ask}</p>
              <p className="ask-why"><b>Why:</b> {i.why}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
