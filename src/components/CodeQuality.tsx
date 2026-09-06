import { codeQuality } from '../content'

export default function CodeQuality() {
  return (
    <section className="section !pt-0">
      <h2 className="font-display text-2xl font-semibold text-ink mb-6">Code Quality &amp; Security</h2>
      <div className="flex flex-wrap gap-3">
        {codeQuality.map((item) => (
          <span
            key={item}
            className="rounded-full border border-edge bg-surface px-4 py-2 text-xs font-medium text-muted hover:text-ink hover:border-violet/40 transition-colors"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}
