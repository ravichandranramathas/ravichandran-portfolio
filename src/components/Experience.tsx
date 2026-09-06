import { useState } from 'react'
import { experience } from '../content'

export default function Experience() {
  return (
    <section id="experience" className="section !pt-0">
      <h2 className="font-display text-3xl font-semibold text-ink mb-2">Experience</h2>
      <p className="text-muted text-sm mb-12">{experience.period} · {experience.location}</p>

      <div className="grid md:grid-cols-[auto_1fr] gap-x-8 gap-y-2">
        <div className="hidden md:flex flex-col items-center pt-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-accent-gradient" />
          <span className="w-px flex-1 bg-edge mt-2" />
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold text-ink">{experience.company}</h3>
          <p className="text-muted text-sm mt-1">{experience.role}</p>

          <div className="mt-6 rounded-2xl border border-edge bg-surface/60 p-6">
            <p className="font-mono text-xs text-blue mb-2">{experience.program}</p>
            <p className="text-muted text-[15px] leading-relaxed">{experience.programSummary}</p>
          </div>

          <div id="projects" className="mt-8 grid sm:grid-cols-2 gap-5 scroll-mt-24">
            {experience.projects.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: (typeof experience.projects)[number] }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-2xl border border-edge bg-surface p-6 flex flex-col hover:border-blue/40 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <h4 className="font-display text-lg font-semibold text-ink">{project.name}</h4>
        <span className="font-mono text-[11px] text-muted/80 whitespace-nowrap pt-1">{project.tag}</span>
      </div>

      <p className="mt-3 text-muted text-sm leading-relaxed flex-1">{project.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span key={t} className="font-mono text-[11px] rounded-full border border-edge px-2.5 py-1 text-muted">
            {t}
          </span>
        ))}
      </div>

      {project.products && (
        <div className="mt-3 flex flex-wrap gap-2">
          {project.products.map((t) => (
            <span key={t} className="text-[11px] rounded-full bg-surface2 px-2.5 py-1 text-muted/80">
              {t}
            </span>
          ))}
        </div>
      )}

      {project.details && (
        <>
          <button
            onClick={() => setOpen((o) => !o)}
            className="focus-ring mt-4 text-left text-xs font-medium text-blue hover:opacity-80 transition-opacity"
          >
            {open ? 'Hide details' : 'View details'}
          </button>
          {open && (
            <ul className="mt-2 space-y-1.5">
              {project.details.map((d) => (
                <li key={d} className="text-xs text-muted/90 flex gap-2">
                  <span className="text-blue">·</span>
                  {d}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  )
}
