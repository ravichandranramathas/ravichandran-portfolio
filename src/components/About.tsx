import { about, profile } from '../content'

export default function About() {
  return (
    <section id="about" className="section !pt-0">
      <div className="grid md:grid-cols-[0.7fr_1.3fr] gap-12 items-center">
        <div className="flex justify-center md:justify-start">
          <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-edge overflow-hidden bg-surface">
            <img src="/profile.jpg" alt="Ravichandran R" className="w-full h-full object-cover" />
          </div>
        </div>

        <div>
          <h2 className="font-display text-3xl font-semibold text-ink mb-5">About</h2>
          <p className="text-muted leading-relaxed text-[15px] max-w-2xl">{about.body}</p>
          <p className="mt-4 font-mono text-xs text-muted/80">{profile.location}</p>
        </div>
      </div>
    </section>
  )
}
