import { useEffect, useState } from 'react'
import { fetchSpotifyMeta, type SpotifyMeta } from '../lib/spotify'

/**
 * Lädt Cover + Titel zu einer Spotify-URL.
 * Schlägt der Abruf fehl (offline, Adblocker), bleibt `meta` null und die
 * aufrufende Komponente zeigt ihre lokalen Fallback-Daten.
 */
export function useSpotifyMeta(url: string) {
  const [meta, setMeta] = useState<SpotifyMeta | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)

    fetchSpotifyMeta(url).then((result) => {
      if (!active) return
      setMeta(result)
      setLoading(false)
    })

    return () => {
      active = false
    }
  }, [url])

  return { meta, loading }
}
