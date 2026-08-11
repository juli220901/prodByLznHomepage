import { useCallback, useEffect, useRef, useState } from 'react'

export type AudioState = {
  playing: boolean
  position: number
  duration: number
  /** Datei fehlt oder ist defekt — der Aufrufer weicht dann auf Spotify aus. */
  failed: boolean
}

/**
 * Ein einzelnes <audio>-Element für die ganze Seite.
 *
 * Warum überhaupt eigene Dateien statt nur Spotify: Ein Klick auf unserer
 * Seite überträgt die User-Geste nicht in ein fremdes iframe. Der
 * Spotify-Player lässt sich daher nicht per Skript starten, der Besucher
 * müsste im Player ein zweites Mal auf Play drücken. Mit einer eigenen
 * Hörprobe startet der Song sofort beim ersten Klick.
 */
export function useAudio() {
  const elementRef = useRef<HTMLAudioElement | null>(null)
  const [state, setState] = useState<AudioState>({
    playing: false,
    position: 0,
    duration: 0,
    failed: false,
  })

  // Element einmalig anlegen und Zustand daran koppeln.
  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'metadata'
    elementRef.current = audio

    const sync = () =>
      setState((s) => ({
        ...s,
        playing: !audio.paused,
        position: audio.currentTime,
        duration: Number.isFinite(audio.duration) ? audio.duration : 0,
      }))

    const onError = () => setState((s) => ({ ...s, playing: false, failed: true }))

    audio.addEventListener('timeupdate', sync)
    audio.addEventListener('loadedmetadata', sync)
    audio.addEventListener('play', sync)
    audio.addEventListener('pause', sync)
    audio.addEventListener('ended', sync)
    audio.addEventListener('error', onError)

    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', sync)
      audio.removeEventListener('loadedmetadata', sync)
      audio.removeEventListener('play', sync)
      audio.removeEventListener('pause', sync)
      audio.removeEventListener('ended', sync)
      audio.removeEventListener('error', onError)
      elementRef.current = null
    }
  }, [])

  /** Lädt eine Quelle und startet sie. Gleiche Quelle = weiterspielen. */
  const play = useCallback((src: string) => {
    const audio = elementRef.current
    if (!audio) return

    const absolute = new URL(src, window.location.href).href
    if (audio.src !== absolute) {
      audio.src = absolute
      audio.currentTime = 0
      setState({ playing: false, position: 0, duration: 0, failed: false })
    }

    // Läuft synchron im Klick-Handler — deshalb erlaubt der Browser die Wiedergabe.
    audio.play().catch(() => setState((s) => ({ ...s, playing: false, failed: true })))
  }, [])

  const toggle = useCallback(() => {
    const audio = elementRef.current
    if (!audio || !audio.src) return
    if (audio.paused) audio.play().catch(() => undefined)
    else audio.pause()
  }, [])

  const stop = useCallback(() => {
    const audio = elementRef.current
    if (!audio) return
    audio.pause()
    audio.currentTime = 0
  }, [])

  const seek = useCallback((seconds: number) => {
    const audio = elementRef.current
    if (audio && Number.isFinite(audio.duration)) audio.currentTime = seconds
  }, [])

  return { ...state, play, toggle, stop, seek }
}
