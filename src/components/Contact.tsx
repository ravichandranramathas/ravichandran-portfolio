import type { ReactNode } from 'react'
import { profile } from '../content'
import { LinkedInIcon, GitHubIcon, XIcon, WhatsAppIcon, MailIcon } from './Icons'

export default function Contact() {
  return (
    <section id="contact" className="section !pt-0 text-center">
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">Let's Build Something Great.</h2>
      <p className="mt-4 text-muted max-w-lg mx-auto leading-relaxed">
        Interested in backend engineering, microservices and scalable enterprise applications? Let's connect.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href={`mailto:${profile.email}`}
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent-gradient text-white text-sm font-medium px-6 py-3 hover:opacity-90 transition-opacity"
        >
          <MailIcon className="w-4 h-4" />
          Email Me
        </a>

        <SocialButton href={profile.whatsapp} label="WhatsApp">
          <WhatsAppIcon className="w-4 h-4" />
        </SocialButton>

        <SocialButton href={profile.linkedin} label="LinkedIn">
          <LinkedInIcon className="w-4 h-4" />
        </SocialButton>

        <SocialButton href={profile.github} label="GitHub">
          <GitHubIcon className="w-4 h-4" />
        </SocialButton>

        <SocialButton href={profile.twitter} label="X (Twitter)">
          <XIcon className="w-4 h-4" />
        </SocialButton>
      </div>
    </section>
  )
}

function SocialButton({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="focus-ring inline-flex items-center gap-2 rounded-full border border-edge text-ink text-sm font-medium px-6 py-3 hover:border-blue/60 transition-colors"
    >
      {children}
      {label}
    </a>
  )
}
