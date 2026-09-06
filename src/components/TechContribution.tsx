import { contributions } from '../content'

export default function TechContribution() {
  return (
    <section className="section !pt-0">
      <h2 className="font-display text-3xl font-semibold text-ink mb-10">Technical Contribution</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-edge rounded-2xl overflow-hidden border border-edge">
        {contributions.map((c) => (
          <div key={c.label} className="bg-bg p-6 hover:bg-surface transition-colors">
            <p className="font-display text-lg font-semibold text-ink">{c.label}</p>
            <p className="mt-1.5 text-xs text-muted leading-relaxed">{c.note}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
