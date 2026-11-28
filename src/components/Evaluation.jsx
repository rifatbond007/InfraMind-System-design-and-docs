import { Section, Flow, Table, Details } from './ui.jsx'

export default function Evaluation() {
  return (
    <Section
      id="evaluation"
      eyebrow="Phase P7"
      title="Evaluation"
      tags={[['built', 'Live recording works'], ['changed', '2 of 13 recorded'], ['blocked', '7 scenarios blocked']]}
      summary="Real faults are now recorded on the test cluster, then replayed to score InfraMind and 6 baselines. Same recording, same score, every time."
    >
      <Flow
        caption="A fault is only recorded after Chaos Mesh confirms it really happened."
        w={138}
        colGap={44}
        nodes={[
          { id: 'sc', col: 0, row: 0, label: 'Scenarios', sub: '13 can run', status: 'built' },
          { id: 'ch', col: 0, row: 1, label: 'Chaos Mesh', sub: 'pod · container', status: 'built' },
          { id: 'lv', col: 1, row: 1, label: 'Live run', sub: 'inject · check', status: 'built' },
          { id: 'fx', col: 1, row: 0, label: 'Recordings', sub: '5 per scenario', status: 'partial' },
          { id: 'rp', col: 2, row: 0, label: 'Replay', sub: 'same every time', status: 'built' },
          { id: 'm', col: 2, row: 1, label: 'Baselines', sub: '5 of 6 run', status: 'built' },
          { id: 's', col: 3, row: 0, label: 'Scoring', sub: 'top-1 · top-3', status: 'built' },
          { id: 'r', col: 3, row: 1, label: 'Report', sub: 'CSV', status: 'built' },
        ]}
        edges={[['sc', 'lv'], ['ch', 'lv'], ['lv', 'fx'], ['fx', 'rp'], ['rp', 's'], ['rp', 'm'], ['m', 's'], ['s', 'r']]}
      />

      <Table head={['', 'Proposal', 'Now']} rows={[
        ['Scenarios', '≥ 10', '20 written; 13 can run (7 tuning, 6 final test); 7 blocked'],
        ['Runs each', '3', '5, each its own recording'],
        ['Compared against', 'Raw alerts', '6 baselines + 4 ablations'],
        ['Recorded data', '—', '2 scenarios × 5 runs (pod kill, container kill)'],
      ]} />

      <h3 className="h3">First scores (tuning scenarios only, not final results)</h3>
      <Table head={['Fault', 'InfraMind top-1', 'InfraMind top-3', 'Best baseline top-1', 'Time to detect']} rows={[
        ['Kill the cart service', '5 / 5', '5 / 5', '4 / 5 (deepest error)', '0.6–2.4 s'],
        ['Kill the shipping container', '2 / 4', '4 / 4', '2 / 4 (deepest error)', '0.8–1.7 s'],
      ]} />
      <p className="note">The final test scenarios have not been run or looked at. Weights are tuned only on the tuning scenarios (D6). One shipping run was set aside: an earlier incident was still open when its fault started.</p>

      <Details title="What we fixed to trust these numbers">
        <ul>
          <li>Each of the 5 runs is a separate recording. Before, one recording was replayed 5 times.</li>
          <li>Each run waits 10 quiet minutes, so an earlier fault never lands in its "normal" baseline.</li>
          <li>A fault the cluster refused is never recorded; the first container-kill runs had no fault at all.</li>
          <li>The baselines now use real evidence. Before, 4 of them guessed in alphabetical order and PageRank copied InfraMind.</li>
        </ul>
        <p><b>Baselines:</b> raw alerts, random service, most errors, deepest error, PageRank, LLM only (LLM only is not run yet).</p>
        <p><b>Still open:</b> 11 scenarios to record, the fault-free (false-alarm) run, the LLM-only baseline, then the one-time final test.</p>
      </Details>
    </Section>
  )
}
