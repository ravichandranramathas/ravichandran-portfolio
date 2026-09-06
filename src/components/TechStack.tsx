import { techStack, secondaryExposure } from '../content'

export default function TechStack() {
  const entries = Object.entries(techStack)

  return (
    <section id="skills" className="section !pt-0">
      <h2 className="font-display text-3xl font-semibold text-ink mb-10">Technology Stack</h2>

      <div className="rounded-2xl border border-edge bg-surface overflow-hidden">
        <div className="flex items-center gap-1.5 px-5 py-3 border-b border-edge">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-3 font-mono text-xs text-muted">stack.json</span>
        </div>

        <div className="p-6 md:p-8 grid md:grid-cols-2 gap-x-10 gap-y-8 font-mono text-sm">
          {entries.map(([category, items]) => (
            <div key={category}>
              <p className="text-blue mb-3">// {category}</p>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-surface2 border border-edge px-2.5 py-1.5 text-ink/90 text-xs hover:border-violet/50 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="px-6 md:px-8 pb-6 md:pb-8">
          <div className="rounded-lg border border-dashed border-edge p-4">
            <p className="font-mono text-xs text-violet mb-3">// secondary exposure</p>
            <div className="flex flex-wrap gap-2">
              {secondaryExposure.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-surface2 border border-edge px-2.5 py-1.5 text-muted text-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
