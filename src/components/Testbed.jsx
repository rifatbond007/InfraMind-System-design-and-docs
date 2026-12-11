import { Section, Flow, PlanBuilt, Table, Pill, Details } from './ui.jsx'

export default function Testbed() {
  return (
    <Section
      id="testbed"
      eyebrow="Phase P1"
      title="Testbed"
      tags={[['built', 'Built'], ['built', 'Runs locally or in a Codespace'], ['changed', 'Stress and network faults not checked']]}
      summary="A local Kubernetes cluster with a demo shop, monitoring tools and a fault injector. One command starts it: make up."
    >
      <Flow
        caption="We break the shop on purpose; monitoring records it; InfraMind reads the monitoring."
        w={132}
        colGap={44}
        nodes={[
          { id: 'chaos', col: 0, row: 0, label: 'Chaos Mesh', sub: 'injects faults', status: 'built' },
          { id: 'app', col: 1, row: 0, label: 'Online Boutique', sub: 'demo shop', status: 'built' },
          { id: 'prom', col: 2, row: 0, label: 'Prometheus', sub: 'metrics + alerts', status: 'external' },
          { id: 'loki', col: 2, row: 1, label: 'Loki', sub: 'logs', status: 'external' },
          { id: 'jae', col: 2, row: 2, label: 'Jaeger', sub: 'traces', status: 'external' },
          { id: 'im', col: 3, row: 1, label: 'InfraMind', sub: 'port 8080', status: 'built' },
        ]}
        edges={[['chaos', 'app'], ['app', 'prom'], ['app', 'loki'], ['app', 'jae'], ['prom', 'im'], ['loki', 'im'], ['jae', 'im']]}
      />

      <PlanBuilt planLabel="Planned" rows={[
        { name: 'Cluster', plan: 'Kubernetes', status: 'built', built: 'kind, 2 nodes, on a 7 GiB laptop or a GitHub Codespace (D31).' },
        { name: 'Demo app', plan: 'Sock Shop', status: 'changed', built: 'Online Boutique (better tracing).' },
        { name: 'Monitoring', plan: 'Existing tools', status: 'built', built: 'Prometheus, Loki, Jaeger, and two Grafana dashboards.' },
        { name: 'Fault injection', plan: 'Chaos Mesh', status: 'changed', built: 'Pod and container faults work. CPU, memory, network not checked yet.' },
      ]} />

      <h3 className="h3">Fault types</h3>
      <Table head={['Fault', 'Works?']} rows={[
        ['Kill a pod', <Pill status="built">Yes</Pill>],
        ['Make a pod fail for a while', <Pill status="built">Yes</Pill>],
        ['Kill a container', <Pill status="built">Yes (since 16 Nov)</Pill>],
        ['Bad configuration rollout', <Pill status="built">Yes</Pill>],
        ['CPU stress', <Pill status="changed">Not checked yet</Pill>],
        ['Memory stress', <Pill status="changed">Not checked yet</Pill>],
        ['Network delay', <Pill status="changed">Not checked yet</Pill>],
      ]} />

      <div className="callout built">
        <b>Fixed 16 Nov (D2-Chaos):</b> Chaos Mesh was set for Docker, but the cluster uses containerd, so container, stress and network faults were silently refused. It now uses containerd; killing a container works. Stress and network faults are each checked live before their scenarios are switched on.
      </div>

      <Details title="Health checks and links">
        <p><b>Latest check:</b> testbed 6/6 (7 Dec, in the Codespace).</p>
        <p>Recordings need steady traffic, so the shop's load generator must be on (off by default to save memory). The recorder now refuses to inject a fault when the baseline has fewer than 100 traced calls.</p>
        <p><b>Grafana:</b> InfraMind / Signals (what goes in) and InfraMind / Incidents (root cause, evidence, summary). Both mark chaos faults, incidents and deploys on every graph.</p>
        <Table head={['Port', 'Tool']} rows={[
          ['30090', 'Prometheus'], ['30093', 'Alertmanager'], ['30300', 'Grafana (InfraMind / Signals and Incidents)'],
          ['30686', 'Jaeger'], ['8080', 'InfraMind API'],
        ]} />
        <p>4 of the 10 shop services send no traces, so the service graph is partial.</p>
      </Details>
    </Section>
  )
}
