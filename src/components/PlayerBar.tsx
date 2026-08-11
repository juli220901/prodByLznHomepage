import { useEffect, useRef, useState } from 'react'
import { Pause, Play, X } from 'lucide-react'
import type { Work } from '../data/works'
import { useSpotifyMeta } from '../hooks/useSpotifyMeta'
import { parseSpotifyUrl, embedUrl, canonicalUrl } from '../lib/spotify'

/**
 * Andockender Player am unteren Rand — mit zwei Betriebsarten:
 *
 * 1. Liegt für den Song eine eigene Hörprobe (`work.audio`) vor, läuft sie
 *    über ein <audio>-Element. Der Song startet dann sofort mit dem ersten
 *    Klick auf die Karte.
 * 2. Ohne eigene Datei wird der offizielle Spotify-Embed geladen. Dort ist
 *    ein zweiter Klick auf Play nötig: Browser übertragen die User-Geste
 *    nicht in ein fremdes iframe, ein Start per Skript wird blockiert.
 */

type Props = {
  work: Work | null
  playing: boolean
  position: number
  duration: number
  onToggle: () => void
  onSeek: (seconds: number) => void
  onClose: () => void
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const total = Math.floor(seconds)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}

export function PlayerBar({
  work,
  playing,
  position,
  duration,
  onToggle,
  onSeek,
  onClose,
}: Props) {
  const [mounted, setMounted] = useState<Work | null>(null)

  // Beim Schließen den letzten Song noch kennen, damit die Leiste sauber
  // hinausgleiten kann, statt vorher leer zu werden.
  useEffect(() => {
    if (work) setMounted(work)
  }, [work])

  const shown = work ?? mounted
  const open = Boolean(work)

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink-900/90 backdrop-blur-xl transition-transform duration-500 ease-out ${
        open ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
      aria-hidden={!open}
    >
      {shown &&
        (shown.audio ? (
          <NativePlayer
            work={shown}
            playing={playing}
            position={position}
            duration={duration}
            onToggle={onToggle}
            onSeek={onSeek}
            onClose={onClose}
            focusable={open}
          />
        ) : (
          <SpotifyPlayer work={shown} onClose={onClose} focusable={open} />
        ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */

type NativeProps = Omit<Props, 'work'> & { work: Work; focusable: boolean }

function NativePlayer({
  work,
  playing,
  position,
  duration,
  onToggle,
  onSeek,
  onClose,
  focusable,
}: NativeProps) {
  const { meta } = useSpotifyMeta(work.url)
  const barRef = useRef<HTMLDivElement>(null)
  const progress = duration > 0 ? (position / duration) * 100 : 0

  const seekFromEvent = (clientX: number) => {
    const bar = barRef.current
    if (!bar || duration <= 0) return
    const { left, width } = bar.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientX - left) / width))
    onSeek(ratio * duration)
  }

  return (
    <div className="container-x flex items-center gap-4 py-4">
      {meta?.thumbnail && (
        <img
          src={meta.thumbnail}
          alt=""
          className="hidden h-14 w-14 shrink-0 rounded-lg object-cover sm:block"
        />
      )}

      <button
        type="button"
        onClick={onToggle}
        tabIndex={focusable ? 0 : -1}
        aria-label={playing ? 'Pause' : 'Abspielen'}
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-flame-500 text-white transition-transform hover:scale-105"
      >
        {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-4">
          <p className="truncate font-display text-sm font-medium">
            {meta?.title || work.title}
            <span className="ml-2 font-sans text-xs font-normal text-ink-500">{work.artist}</span>
          </p>
          <span className="shrink-0 text-xs text-ink-500 tabular-nums">
            {formatTime(position)} / {formatTime(duration)}
          </span>
        </div>

        {/* Klickbarer Fortschrittsbalken */}
        <div
          ref={barRef}
          role="slider"
          tabIndex={focusable ? 0 : -1}
          aria-label="Position im Song"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(position)}
          onClick={(e) => seekFromEvent(e.clientX)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') onSeek(Math.min(duration, position + 5))
            if (e.key === 'ArrowLeft') onSeek(Math.max(0, position - 5))
          }}
          className="group mt-2 cursor-pointer py-2"
        >
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-flame-500 transition-[width] duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <a
        href={canonicalUrl(parseSpotifyUrl(work.url)!)}
        target="_blank"
        rel="noreferrer"
        tabIndex={focusable ? 0 : -1}
        className="hidden shrink-0 rounded-full border border-white/15 px-4 py-2 text-xs transition-colors hover:border-white/40 hover:bg-white/5 md:block"
      >
        Ganzer Song auf Spotify
      </a>

      <CloseButton onClose={onClose} focusable={focusable} />
    </div>
  )
}

/* ------------------------------------------------------------------ */

function SpotifyPlayer({
  work,
  onClose,
  focusable,
}: {
  work: Work
  onClose: () => void
  focusable: boolean
}) {
  const ref = parseSpotifyUrl(work.url)
  if (!ref) return null

  return (
    <div className="container-x flex items-center gap-4 py-3">
      <div className="min-w-0 flex-1">
        {/* Hinweis, weil der Browser den Start im fremden iframe blockiert.
            Er verschwindet, sobald für den Song eine eigene Hörprobe
            hinterlegt ist (siehe public/audio/LIESMICH.md). */}
        <p className="mb-1.5 hidden text-xs text-ink-500 sm:block">
          <span className="text-flame-400">{work.title}</span> ist geladen — auf Play drücken
        </p>
        <iframe
          key={ref.id}
          title={`Spotify Player: ${work.title}`}
          src={embedUrl(ref)}
          width="100%"
          height="80"
          frameBorder="0"
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="rounded-xl"
        />
      </div>
      <CloseButton onClose={onClose} focusable={focusable} />
    </div>
  )
}

function CloseButton({ onClose, focusable }: { onClose: () => void; focusable: boolean }) {
  return (
    <button
      type="button"
      onClick={onClose}
      tabIndex={focusable ? 0 : -1}
      aria-label="Player schließen"
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-ink-300 transition-colors hover:border-white/30 hover:text-white"
    >
      <X size={18} />
    </button>
  )
}
