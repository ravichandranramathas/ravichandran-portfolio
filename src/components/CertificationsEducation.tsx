import { certifications, education, interests, trailheadUrl } from '../content'

export default function CertificationsEducation() {
  return (
    <section id="certifications" className="section !pt-0">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink mb-6">Certifications</h2>
          <ul className="space-y-4">
            {certifications.map((c) => (
              <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-edge pb-4">
                <span className="text-ink text-sm">{c.name}</span>
                <span className="font-mono text-xs text-muted whitespace-nowrap">{c.year}</span>
              </li>
            ))}
          </ul>

          <a
            href={trailheadUrl}
            target="_blank"
            rel="noreferrer"
            className="focus-ring mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-blue hover:opacity-80 transition-opacity"
          >
            View Trailhead Profile
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>

          <h2 className="font-display text-2xl font-semibold text-ink mt-10 mb-4">Education</h2>
          <p className="text-ink text-sm">{education.degree}</p>
          <p className="text-muted text-sm mt-1">{education.school}</p>
          <p className="font-mono text-xs text-muted mt-1">{education.detail}</p>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-ink mb-6">Engineering Interests</h2>
          <div className="flex flex-wrap gap-2.5">
            {interests.map((i) => (
              <span
                key={i}
                className="rounded-full bg-surface2 border border-edge px-4 py-2 text-xs text-muted hover:text-ink hover:border-blue/40 transition-colors"
              >
                {i}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
