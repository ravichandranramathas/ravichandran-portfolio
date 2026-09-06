export default function EngineeringVisual() {
  const mainFlow = ['Application', 'Backend Services', 'REST APIs', 'Enterprise Integrations']
  const branch = ['Backend Services', 'Kafka', 'Notifications']

  return (
    <section className="section !pt-0">
      <h2 className="font-display text-3xl font-semibold text-ink mb-3">How It Fits Together</h2>
      <p className="text-muted text-sm mb-10 max-w-xl">
        A conceptual view of how my backend work connects — not a diagram of any real production architecture.
      </p>

      <div className="rounded-2xl border border-edge bg-surface/60 p-8 md:p-12 space-y-10">
        <Flow steps={mainFlow} />
        <Flow steps={branch} accent="violet" />
      </div>
    </section>
  )
}

function Flow({ steps, accent = 'blue' }: { steps: string[]; accent?: 'blue' | 'violet' }) {
  const dot = accent === 'blue' ? 'bg-blue' : 'bg-violet'
  return (
    <div className="flex flex-wrap items-center gap-3 md:gap-4">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-3 md:gap-4">
          <div className="flex items-center gap-2.5 rounded-xl border border-edge bg-bg px-4 py-2.5">
            <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
            <span className="font-mono text-xs sm:text-sm text-ink">{step}</span>
          </div>
          {i < steps.length - 1 && (
            <svg width="22" height="10" viewBox="0 0 22 10" fill="none" className="text-muted/60 shrink-0">
              <path d="M0 5h18M14 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      ))}
    </div>
  )
}
