import { Section, Flow, Table, Details } from './ui.jsx'

export default function Evaluation() {
  return (
    <Section
      id="evaluation"
      eyebrow="Phase P7"
      title="Evaluation"
      tags={[['built', 'Final results'], ['built', '13 of 13 recorded'], ['blocked', '7 scenarios blocked']]}
      summary="Real faults are recorded on the test cluster, then replayed to score InfraMind against 5 other methods. The test set was scored once, after everything was frozen."
    >
      <Flow
        caption="A fault is only recorded after Chaos Mesh confirms it really happened."
        w={138}
        colGap={44}
        nodes={[
          { id: 'sc', col: 0, row: 0, label: 'Scenarios', sub: '13 can run', status: 'built' },
          { id: 'ch', col: 0, row: 1, label: 'Chaos Mesh', sub: 'pod · container', status: 'built' },
          { id: 'lv', col: 1, row: 1, label: 'Live run', sub: 'inject · check', status: 'built' },
          { id: 'fx', col: 1, row: 0, label: 'Recordings', sub: '5 per scenario', status: 'built' },
          { id: 'rp', col: 2, row: 0, label: 'Replay', sub: 'same every time', status: 'built' },
          { id: 'm', col: 2, row: 1, label: 'Baselines', sub: '5 of 6 run', status: 'changed' },
          { id: 's', col: 3, row: 0, label: 'Scoring', sub: 'top-1 · top-3', status: 'built' },
          { id: 'r', col: 3, row: 1, label: 'Report', sub: 'mean · std · 95% CI', status: 'built' },
        ]}
        edges={[['sc', 'lv'], ['ch', 'lv'], ['lv', 'fx'], ['fx', 'rp'], ['rp', 's'], ['rp', 'm'], ['m', 's'], ['s', 'r']]}
      />

      <Table head={['', 'Proposal', 'Now']} rows={[
        ['Scenarios', '≥ 10', '20 written; 13 can run (7 tuning, 6 final test); 7 blocked'],
        ['Runs each', '3', '5, each its own recording'],
        ['Compared against', 'Raw alerts', '5 baselines + 4 ablations (LLM only not run)'],
        ['Recorded data', '—', '13 scenarios × 5 runs, plus a 45 minute fault-free run'],
      ]} />

      <h3 className="h3">Final results (6 test scenarios, 27 scored faults)</h3>
      <Table head={['Method', 'Detected', 'Ranked first', 'In top three', 'MRR']} rows={[
        [<b>InfraMind</b>, <b>100%</b>, <b>92.6%</b>, <b>100%</b>, <b>0.963</b>],
        ['Deepest erroring span', '70.4%', '51.9%', '70.4%', '0.605'],
        ['PageRank (as in MicroRCA)', '100%', '22.2%', '70.4%', '0.531'],
        ['Random ranking', '100%', '11.1%', '25.9%', '0.282'],
        ['Highest error rate', '77.8%', '0%', '37.0%', '0.185'],
        ['Raw Alertmanager', '0%', '0%', '0%', '0'],
      ]} />
      <p className="note">Median time to detect: 15 s. Removing the graph walk drops "ranked first" to 74.1%; removing the LLM changes nothing. Tuning scenarios: InfraMind 71.4% first. Fault-free run: 1 false alarm in 45 minutes. For the baselines, "Detected" means they returned a ranking.</p>

      <Details title="What we fixed to trust these numbers">
        <ul>
          <li>Each of the 5 runs is a separate recording. Before, one recording was replayed 5 times.</li>
          <li>Each run waits 10 quiet minutes, so an earlier fault never lands in its "normal" baseline.</li>
          <li>A fault the cluster refused is never recorded; the first container-kill runs had no fault at all.</li>
          <li>The baselines now use real evidence. Before, 4 of them guessed in alphabetical order and PageRank copied InfraMind.</li>
          <li>The recorder refuses to inject unless the baseline had enough traffic (at least 100 traced calls).</li>
        </ul>
        <p><b>Limits:</b> only 6 test scenarios, so the confidence intervals are wide; two test misses came from rollouts left over from the scenario recorded just before; the LLM-only baseline and alert reduction were not measured; CPU, memory and network faults are not included yet.</p>
      </Details>
    </Section>
  )
}
