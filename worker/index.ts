/**
 * Spotify-Proxy, damit beim Seitenaufruf keine Besucherdaten zu Spotify fließen.
 *
 * Vorher holte der Browser jedes Cover und jeden Titel direkt bei Spotify —
 * damit ging die IP-Adresse jedes Besuchers dorthin, ohne dass er etwas
 * angeklickt hätte. Jetzt fragt dieser Worker bei Spotify an; für Spotify sieht
 * es aus, als käme die Anfrage von Cloudflare, nicht vom Besucher.
 *
 * Zwei Endpunkte:
 *   /api/spotify/meta?type=track&id=…   Titel + Coveradresse
 *   /api/spotify/cover?src=…            das Coverbild selbst
 *
 * Beides wird am Cloudflare-Edge zwischengespeichert. Weil alle Besucher
 * dieselben zehn Songs sehen, entstehen real nur eine Handvoll Anfragen pro
 * Tag bei Spotify.
 */

export interface Env {
  /** Bindung an die gebauten Dateien aus dist/ — siehe wrangler.jsonc. */
  ASSETS: Fetcher
}

/** Muss zu `SpotifyRef['type']` in src/lib/spotify.ts passen. */
const TYPES = new Set(['track', 'album', 'playlist', 'artist', 'episode'])

/** Spotify-IDs sind Base62. Alles andere weisen wir ab, statt es weiterzureichen. */
const ID_PATTERN = /^[A-Za-z0-9]{1,40}$/

/**
 * Nur Spotifys eigene Bildhosts. Ohne diese Prüfung wäre der Endpunkt ein
 * offener Proxy, über den Fremde beliebige Inhalte unter unserer Domain
 * ausliefern könnten.
 */
function isSpotifyImageHost(hostname: string): boolean {
  return (
    hostname === 'scdn.co' ||
    hostname.endsWith('.scdn.co') ||
    hostname.endsWith('.spotifycdn.com')
  )
}

/** Einen Tag im Browser, eine Woche am Edge — Cover und Titel ändern sich nie. */
const CACHE_META = 'public, max-age=86400, s-maxage=604800'
const CACHE_IMAGE = 'public, max-age=604800, s-maxage=2592000, immutable'

function json(data: unknown, status = 200, cacheControl = 'no-store'): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': cacheControl,
    },
  })
}

async function handleMeta(url: URL, request: Request): Promise<Response> {
  const type = url.searchParams.get('type') ?? ''
  const id = url.searchParams.get('id') ?? ''

  if (!TYPES.has(type) || !ID_PATTERN.test(id)) {
    return json({ error: 'Ungültige Song-Kennung.' }, 400)
  }

  const canonical = `https://open.spotify.com/${type}/${id}`
  const upstream = await fetch(
    `https://open.spotify.com/oembed?url=${encodeURIComponent(canonical)}`,
    {
      headers: { accept: 'application/json' },
      // Spotifys Antwort selbst noch einmal am Edge halten, damit auch ein
      // Cache-Miss im Worker nicht zwingend eine Anfrage nach außen auslöst.
      cf: { cacheTtl: 86400, cacheEverything: true },
    },
  )

  if (!upstream.ok) {
    return json({ error: 'Spotify antwortet gerade nicht.' }, 502)
  }

  const data = (await upstream.json()) as {
    title?: string
    thumbnail_url?: string
    iframe_url?: string
  }

  // Die Coveradresse wird auf den eigenen Endpunkt umgeschrieben, sonst würde
  // der Browser das Bild doch wieder direkt bei Spotify anfragen.
  let thumbnail = ''
  if (data.thumbnail_url) {
    try {
      const source = new URL(data.thumbnail_url)
      if (isSpotifyImageHost(source.hostname)) {
        thumbnail = `/api/spotify/cover?src=${encodeURIComponent(source.toString())}`
      }
    } catch {
      /* Kaputte Adresse von Spotify: dann eben ohne Cover. */
    }
  }

  const body = {
    title: data.title ?? '',
    thumbnail,
    // Nur für den Fall, dass jemand wirklich auf Play drückt — erst dann
    // entsteht überhaupt eine Verbindung zu Spotify.
    embedUrl:
      data.iframe_url ??
      `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`,
  }

  const response = json(body, 200, CACHE_META)
  if (request.method === 'HEAD') return new Response(null, { headers: response.headers })
  return response
}

async function handleCover(url: URL): Promise<Response> {
  const src = url.searchParams.get('src')
  if (!src) return new Response('Fehlender Parameter.', { status: 400 })

  let target: URL
  try {
    target = new URL(src)
  } catch {
    return new Response('Ungültige Adresse.', { status: 400 })
  }

  if (target.protocol !== 'https:' || !isSpotifyImageHost(target.hostname)) {
    return new Response('Nicht erlaubt.', { status: 403 })
  }

  const upstream = await fetch(target.toString(), {
    cf: { cacheTtl: 2592000, cacheEverything: true },
  })

  if (!upstream.ok) {
    return new Response('Cover nicht verfügbar.', { status: 502 })
  }

  // Bewusst nur die Header übernehmen, die wir brauchen — alles von Spotify
  // durchzureichen würde auch deren Cookies und Tracking-Header mitnehmen.
  const headers = new Headers({
    'content-type': upstream.headers.get('content-type') ?? 'image/jpeg',
    'cache-control': CACHE_IMAGE,
  })

  return new Response(upstream.body, { status: 200, headers })
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url)

    if (!url.pathname.startsWith('/api/')) {
      // Alles andere ist eine normale Datei aus dist/.
      return env.ASSETS.fetch(request)
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Methode nicht erlaubt.', { status: 405, headers: { allow: 'GET, HEAD' } })
    }

    const cache = caches.default
    const cached = await cache.match(request)
    if (cached) return cached

    let response: Response
    if (url.pathname === '/api/spotify/meta') {
      response = await handleMeta(url, request)
    } else if (url.pathname === '/api/spotify/cover') {
      response = await handleCover(url)
    } else {
      response = new Response('Nicht gefunden.', { status: 404 })
    }

    // Nur erfolgreiche Antworten behalten, damit ein kurzer Ausfall bei Spotify
    // sich nicht tagelang im Cache festsetzt.
    if (response.ok) {
      ctx.waitUntil(cache.put(request, response.clone()))
    }

    return response
  },
} satisfies ExportedHandler<Env>
