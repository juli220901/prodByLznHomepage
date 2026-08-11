import { ArrowUp } from 'lucide-react'
import { site } from '../data/site'

export function Footer() {
  return (
    <footer className="border-t border-white/8 py-12">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-bold tracking-[0.2em]">{site.name}</p>
            <p className="mt-1 text-sm text-ink-500">{site.role}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-ink-300 transition-colors hover:text-flame-400"
              >
                {social.label}
              </a>
            ))}
            <a
              href="#top"
              aria-label="Nach oben"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 transition-colors hover:border-white/40 hover:bg-white/5"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/8 pt-6 text-xs text-ink-500 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Alle Rechte vorbehalten.
          </p>
          {/* TODO(Lezzeno): In Deutschland/Österreich sind Impressum und
              Datenschutzerklärung für geschäftliche Seiten Pflicht. */}
          <p className="flex gap-5">
            <a href="#" className="transition-colors hover:text-ink-300">
              Impressum
            </a>
            <a href="#" className="transition-colors hover:text-ink-300">
              Datenschutz
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
