import { profile } from '../content'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[36rem] h-[36rem] rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, rgb(var(--accent-violet)), transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute top-24 -left-32 w-[28rem] h-[28rem] rounded-full blur-3xl opacity-10"
        style={{ background: 'radial-gradient(circle, rgb(var(--accent-blue)), transparent 70%)' }}
      />

      <div className="section grid md:grid-cols-[1.15fr_0.85fr] gap-14 items-center pt-32 md:pt-40">
        <div className="animate-rise">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-muted border border-edge rounded-full px-3 py-1 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Open to backend engineering roles
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-ink">
            <span className="block bg-accent-gradient bg-clip-text text-transparent">Ravichandran</span>
            {profile.role}
          </h1>

          <p className="mt-6 text-lg text-muted max-w-xl leading-relaxed">{profile.tagline}</p>

          <p className="mt-4 text-[15px] text-muted/90 max-w-xl leading-relaxed">{profile.heroBlurb}</p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#experience"
              className="focus-ring rounded-full bg-accent-gradient text-white text-sm font-medium px-6 py-3 hover:opacity-90 transition-opacity"
            >
              View Experience
            </a>
            <a
              href={profile.resumeUrl}
              download="Ravichandran_R_Resume.pdf"
              className="focus-ring rounded-full border border-edge text-ink text-sm font-medium px-6 py-3 hover:border-blue/60 transition-colors"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="focus-ring text-sm font-medium text-muted hover:text-ink transition-colors px-2 py-3"
            >
              Contact Me →
            </a>
          </div>
        </div>

        <div className="animate-rise [animation-delay:120ms] flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-accent-gradient opacity-40 blur-xl" />
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-edge overflow-hidden bg-surface">
              <img
                src="/profile.jpg"
                alt="Portrait of Ravichandran R"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
