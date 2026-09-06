import { languages, internships } from '../content'

export default function LanguagesInternships() {
  return (
    <section className="section !pt-0">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink mb-6">Languages</h2>
          <ul className="space-y-4">
            {languages.map((l) => (
              <li key={l.name} className="flex items-baseline justify-between gap-4 border-b border-edge pb-4">
                <span className="text-ink text-sm">{l.name}</span>
                <span className="font-mono text-xs text-muted text-right">{l.level}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-ink mb-6">Internships</h2>
          <ul className="space-y-4">
            {internships.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-muted leading-relaxed">
                <span className="text-blue mt-1 shrink-0">·</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
