import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Section } from './ui/Section'
import { WorkCard } from './WorkCard'
import { works, type Work } from '../data/works'
import { site } from '../data/site'

type Props = {
  activeWork: Work | null
  playing: boolean
  onPlay: (work: Work) => void
}

export function Works({ activeWork, playing, onPlay }: Props) {
  const roles = useMemo(() => ['Alle', ...new Set(works.map((w) => w.role))], [])
  const [filter, setFilter] = useState('Alle')

  const visible = filter === 'Alle' ? works : works.filter((w) => w.role === filter)

  return (
    <Section
      id="works"
      eyebrow="Referenzen"
      title={
        <>
          Hör dir an, <span className="text-ink-500">wie es klingt.</span>
        </>
      }
      intro="Ausgewählte Releases — Cover und Titel kommen live von Spotify. Klick auf eine Karte, um direkt hier reinzuhören."
    >
      {roles.length > 2 && (
        <div className="mb-10 flex flex-wrap gap-2">
          {roles.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setFilter(role)}
              className={`rounded-full border px-4 py-2 text-sm transition-all ${
                filter === role
                  ? 'border-flame-500 bg-flame-500 text-white'
                  : 'border-white/10 text-ink-300 hover:border-white/30 hover:text-white'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      )}

      <ul className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((work, i) => (
          <WorkCard
            key={work.url}
            work={work}
            index={i}
            isActive={activeWork?.url === work.url}
            isPlaying={activeWork?.url === work.url && playing}
            onPlay={onPlay}
          />
        ))}
      </ul>

      <div className="mt-12 flex justify-center">
        <a
          href={site.spotifyArtist}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium transition-colors hover:border-white/40 hover:bg-white/5"
        >
          Alle Releases auf Spotify
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </Section>
  )
}
