import { production } from '../content'

export default function Production() {
  return (
    <section className="section !pt-0">
      <h2 className="font-display text-3xl font-semibold text-ink mb-3">Production &amp; DevOps Experience</h2>
      <p className="text-muted text-sm mb-10 max-w-2xl leading-relaxed">{production.note}</p>

      <div className="rounded-2xl border border-edge bg-surface/60 p-6 md:p-8 space-y-8">
        <div>
          <p className="font-mono text-xs text-muted mb-3">Deployment flow</p>
          <div className="flex flex-wrap items-center gap-2">
            {production.pipeline.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-lg bg-accent-gradient px-3 py-1.5 text-xs font-medium text-white">{step}</span>
                {i < production.pipeline.length - 1 && <span className="text-muted/50">→</span>}
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-xs text-muted mb-3">Release stages</p>
          <div className="flex flex-wrap items-center gap-2">
            {production.stages.map((stage, i) => (
              <div key={stage} className="flex items-center gap-2">
                <span className="rounded-lg border border-edge px-3 py-1.5 text-xs font-mono text-muted">{stage}</span>
                {i < production.stages.length - 1 && <span className="text-muted/40 text-xs">→</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
