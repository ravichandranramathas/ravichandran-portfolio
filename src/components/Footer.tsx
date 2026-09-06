import { profile } from '../content'

export default function Footer() {
  return (
    <footer className="border-t border-edge">
      <div className="section !py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="font-mono">Built with React · TypeScript · Tailwind</span>
      </div>
    </footer>
  )
}
