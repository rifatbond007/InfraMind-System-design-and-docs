import { Section, Flow, PlanBuilt, Details } from './ui.jsx'

export default function Packaging() {
  return (
    <Section
      id="packaging"
      eyebrow="Phase P8"
      title="Packaging & deployment"
      tags={[['built', 'Public image on GHCR'], ['changed', 'Helm install on other clusters is new']]}
      summary="InfraMind ships as one public Docker image and a Helm chart with 4 parts, so it can run on your own cluster. Docker Compose runs the full pipeline locally."
    >
      <Flow
        caption="4 parts instead of 7: alerting and the LLM run inside the rca part."
        w={140}
        colGap={48}
        nodes={[
          { id: 'img', col: 0, row: 1, label: 'Image', sub: 'one for all', status: 'built' },
          { id: 'ch', col: 1, row: 1, label: 'Helm chart', sub: 'installs it', status: 'built' },
          { id: 'api', col: 2, row: 0, label: 'api', sub: 'web API', status: 'built' },
          { id: 'ing', col: 2, row: 1, label: 'ingestion', sub: 'collectors', status: 'built' },
          { id: 'det', col: 2, row: 2, label: 'detection', sub: '+ grouping', status: 'built' },
          { id: 'rca', col: 2, row: 3, label: 'rca', sub: '+ save · LLM · alert', status: 'built' },
          { id: 'sm', col: 3, row: 0, label: 'Monitoring', sub: 'optional', status: 'partial' },
          { id: 'pm', col: 3, row: 2, label: 'Monitoring', sub: 'optional', status: 'partial' },
        ]}
        edges={[['img', 'ch'], ['ch', 'api'], ['ch', 'ing'], ['ch', 'det'], ['ch', 'rca'], ['api', 'sm'], ['ing', 'pm'], ['det', 'pm'], ['rca', 'pm']]}
      />

      <PlanBuilt planLabel="Planned" rows={[
        { name: 'Image', plan: 'One per part', status: 'built', built: 'One image, runs as non-root, published by CI to ghcr.io/rifatbond007/inframind-core.' },
        { name: 'Helm chart', plan: '7 parts', status: 'changed', built: '4 parts (D27).' },
        { name: 'Permissions', plan: 'Read-only', status: 'built', built: 'Read-only.' },
        { name: 'Self-metrics', plan: 'Yes', status: 'built', built: '8 metrics, shown on two Grafana dashboards.' },
        { name: 'Docker Compose', plan: '—', status: 'built', built: 'Runs everything locally.' },
        { name: 'On your cluster', plan: 'make up-app', status: 'changed', built: 'helm install with your own Prometheus, Loki, Jaeger, Redis and Postgres; not yet tried outside our test cluster.' },
        { name: 'Remote testbed', plan: '—', status: 'built', built: 'make remote-on runs every make target in a GitHub Codespace (D31).' },
      ]} />

      <Details title="Install it on your cluster">
        <ul>
          <li><code>helm install inframind deploy/helm/inframind --set image.tag=dev -f my-values.yaml</code></li>
          <li>In <code>my-values.yaml</code>, set <code>config.PROMETHEUS_URL</code>, <code>LOKI_URL</code>, <code>JAEGER_URL</code>, <code>REDIS_URL</code>, <code>POSTGRES_URL</code> and <code>INFRAMIND_WATCH_NAMESPACES</code>. Redis and Postgres are not bundled.</li>
          <li>Access is read-only: get, list and watch. An LLM key is optional (<code>secretRef.LLM_API_KEY</code>).</li>
        </ul>
        <p><b>The 8 metrics:</b> signals received, anomalies found, incidents opened, RCA time, LLM time, alerts sent, and per call edge: call latency and call errors (for the service graph in Grafana).</p>
      </Details>
    </Section>
  )
}
