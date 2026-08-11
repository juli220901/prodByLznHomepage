/**
 * Spotify-Anbindung ohne API-Key.
 *
 * Titel und Cover kommen aus Spotifys offenem oEmbed-Endpoint, allerdings
 * nicht direkt: Der Browser fragt unseren eigenen Worker (siehe worker/index.ts),
 * der wiederum bei Spotify anfragt. Sonst ginge die IP-Adresse jedes Besuchers
 * schon beim Seitenaufbau an Spotify — ohne dass er etwas angeklickt hätte,
 * und damit ohne Einwilligung.
 *
 * Für die Wiedergabe nutzen wir den offiziellen Embed-Player als iframe. Der
 * lädt bewusst erst, wenn jemand wirklich auf Play drückt; ist für den Song
 * eine eigene Hörprobe hinterlegt, entsteht überhaupt keine Verbindung zu
 * Spotify. So ist die Vorschau lizenzrechtlich sauber und Streams zählen für
 * den Künstler.
 */

export type SpotifyMeta = {
  title: string
  thumbnail: string
  embedUrl: string
}

export type SpotifyRef = {
  type: 'track' | 'album' | 'playlist' | 'artist' | 'episode'
  id: string
}

/** Eigener Endpunkt statt open.spotify.com — siehe Kommentar oben. */
const META_ENDPOINT = '/api/spotify/meta'

/** Akzeptiert offene URLs, intl-Varianten (`/intl-de/`) und `spotify:track:…`-URIs. */
export function parseSpotifyUrl(input: string): SpotifyRef | null {
  const uri = input.match(/^spotify:(track|album|playlist|artist|episode):([A-Za-z0-9]+)/)
  if (uri) return { type: uri[1] as SpotifyRef['type'], id: uri[2] }

  const url = input.match(
    /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist|artist|episode)\/([A-Za-z0-9]+)/,
  )
  if (url) return { type: url[1] as SpotifyRef['type'], id: url[2] }

  return null
}

export function embedUrl(ref: SpotifyRef): string {
  const params = new URLSearchParams({ utm_source: 'generator', theme: '0' })
  return `https://open.spotify.com/embed/${ref.type}/${ref.id}?${params}`
}

export function canonicalUrl(ref: SpotifyRef): string {
  return `https://open.spotify.com/${ref.type}/${ref.id}`
}

/**
 * Doppelter Cache: im Speicher für die Sitzung, im sessionStorage über
 * Reloads hinweg. Beides fällt still auf einen Netzwerk-Call zurück.
 */
const memory = new Map<string, Promise<SpotifyMeta | null>>()
const STORAGE_PREFIX = 'sp-oembed:'

function readCache(key: string): SpotifyMeta | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_PREFIX + key)
    return raw ? (JSON.parse(raw) as SpotifyMeta) : null
  } catch {
    return null
  }
}

function writeCache(key: string, value: SpotifyMeta) {
  try {
    sessionStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value))
  } catch {
    /* privater Modus / Speicher voll — nicht schlimm, dann eben ohne Cache */
  }
}

export function fetchSpotifyMeta(url: string): Promise<SpotifyMeta | null> {
  const ref = parseSpotifyUrl(url)
  if (!ref) return Promise.resolve(null)

  const key = `${ref.type}:${ref.id}`
  const hit = memory.get(key)
  if (hit) return hit

  const cached = readCache(key)
  if (cached) {
    const settled = Promise.resolve(cached)
    memory.set(key, settled)
    return settled
  }

  const query = new URLSearchParams({ type: ref.type, id: ref.id })
  const request = fetch(`${META_ENDPOINT}?${query}`)
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
    .then((json: { title?: string; thumbnail?: string; embedUrl?: string }) => {
      const meta: SpotifyMeta = {
        title: json.title ?? '',
        // Zeigt auf /api/spotify/cover, nicht auf i.scdn.co — das Bild holt
        // ebenfalls der Worker.
        thumbnail: json.thumbnail ?? '',
        embedUrl: json.embedUrl ?? embedUrl(ref),
      }
      writeCache(key, meta)
      return meta
    })
    .catch(() => {
      // Fehlgeschlagene Anfragen nicht dauerhaft cachen: beim nächsten
      // Rendern darf es erneut versucht werden.
      memory.delete(key)
      return null
    })

  memory.set(key, request)
  return request
}
