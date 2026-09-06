import { academicProjects, type AcademicProject } from '../content'

export default function Academic() {
  return (
    <section className="section !pt-0">
      <h2 className="font-display text-2xl font-semibold text-ink mb-6">Academic Projects</h2>
      <div className="grid sm:grid-cols-2 gap-5">
        {academicProjects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: AcademicProject }) {
  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-semibold text-ink">{project.name}</h3>
        {project.url && (
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-muted shrink-0 mt-1"
          >
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        )}
      </div>
      <p className="mt-2 text-sm text-muted leading-relaxed">{project.summary}</p>
      {project.venues && (
        <div className="mt-4 flex flex-wrap gap-2">
          {project.venues.map((v) => (
            <span key={v} className="font-mono text-[11px] rounded-full border border-edge px-2.5 py-1 text-muted">
              {v}
            </span>
          ))}
        </div>
      )}
    </>
  )

  const className = 'block rounded-2xl border border-edge bg-surface p-6 h-full hover:border-blue/40 transition-colors'

  if (project.url) {
    return (
      <a href={project.url} target="_blank" rel="noreferrer" className={`focus-ring ${className}`}>
        {content}
      </a>
    )
  }

  return <div className={className}>{content}</div>
}
