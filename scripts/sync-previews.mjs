#!/usr/bin/env node
/**
 * Holt für jeden Song in src/data/works.json den 30-Sekunden-Ausschnitt, den
 * Spotify für seinen Embed-Player bereitstellt, legt ihn unter public/audio/
 * ab und trägt den Pfad in works.json ein.
 *
 * Hintergrund: Browser lassen sich nicht dazu bringen, ein fremdes iframe per
 * Skript zu starten. Nur mit einer Datei auf der eigenen Domain startet ein
 * Song mit dem ersten Klick. Da es um eigene Releases geht, ist das
 * unproblematisch.
 *
 * ACHTUNG QUALITÄT: Spotifys Vorschau ist auf 96 kbps heruntergerechnet. Für
 * ein Mixing- und Mastering-Portfolio ist das eigentlich zu wenig. Am besten
 * die Dateien später durch eigene Exporte aus den Mastern ersetzen
 * (20–30 Sekunden, MP3 192 kbps) — der Dateiname muss dabei gleich bleiben,
 * dann ist in works.json nichts zu ändern.
 *
 * Läuft automatisch bei jedem `npm run build` — also auch bei Cloudflare
 * Pages, nachdem im Admin-Bereich ein Song hinzugefügt wurde. Von Hand:
 *
 *   npm run sync-previews          nur fehlende Hörproben holen
 *   npm run sync-previews -- --force   alle neu holen
 *
 * Ein Fehler hier darf den Build nie stoppen: Songs ohne Hörprobe laufen
 * weiterhin über den Spotify-Player, nur eben mit einem Klick mehr.
 */

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const worksFile = path.join(root, 'src/data/works.json')
const audioDir = path.join(root, 'public/audio')

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36'

/** Dateiname aus dem Titel: klein, ohne Umlaute und Sonderzeichen. */
function slugify(title) {
  return title
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function trackId(url) {
  const match = String(url).match(
    /(?:open\.spotify\.com\/(?:intl-[a-z-]+\/)?track\/|spotify:track:)([A-Za-z0-9]+)/,
  )
  return match ? match[1] : null
}

/** Die Vorschau-URL steckt im JSON, das die Embed-Seite mitliefert. */
async function findPreviewUrl(id) {
  const response = await fetch(`https://open.spotify.com/embed/track/${id}`, {
    headers: { 'User-Agent': UA },
  })
  if (!response.ok) throw new Error(`Embed-Seite antwortete mit ${response.status}`)

  const html = await response.text()
  const match = html.match(/"audioPreview"\s*:\s*\{\s*"url"\s*:\s*"([^"]+)"/)
  return match ? match[1].replace(/\\u0026/g, '&') : null
}

async function download(url, target) {
  const response = await fetch(url, { headers: { 'User-Agent': UA } })
  if (!response.ok) throw new Error(`Download fehlgeschlagen (${response.status})`)
  await writeFile(target, Buffer.from(await response.arrayBuffer()))
}

const force = process.argv.includes('--force')

async function main() {
const data = JSON.parse(await readFile(worksFile, 'utf8'))
await mkdir(audioDir, { recursive: true })

let added = 0
let skipped = 0
let failed = 0

for (const work of data.works) {
  const label = work.title || work.url

  // Von Hand hinterlegte Dateien nie überschreiben.
  if (work.audio && !force) {
    const onDisk = path.join(root, 'public', work.audio.replace(/^\//, ''))
    if (existsSync(onDisk)) {
      console.log(`  übersprungen  ${label} (hat schon eine Hörprobe)`)
      skipped++
      continue
    }
  }

  const id = trackId(work.url)
  if (!id) {
    console.log(`  ! keine Track-ID  ${label} (Alben und Playlists haben keine Vorschau)`)
    failed++
    continue
  }

  try {
    const previewUrl = await findPreviewUrl(id)
    if (!previewUrl) {
      console.log(`  ! keine Vorschau  ${label} — Spotify liefert für diesen Song keine`)
      failed++
      continue
    }

    const filename = `${slugify(work.title || id)}.mp3`
    await download(previewUrl, path.join(audioDir, filename))
    work.audio = `/audio/${filename}`
    console.log(`  ✓ geladen      ${label} -> public/audio/${filename}`)
    added++
  } catch (error) {
    console.log(`  ! Fehler       ${label}: ${error.message}`)
    failed++
  }
}

  // Nur schreiben, wenn sich etwas geändert hat — sonst rauscht bei jedem
  // Build eine unnötige Dateiänderung durch.
  if (added > 0) await writeFile(worksFile, `${JSON.stringify(data, null, 2)}\n`)

  console.log(
    `\nFertig: ${added} geladen, ${skipped} übersprungen, ${failed} ohne Vorschau.` +
      (added ? '\nDiese Songs starten jetzt mit einem Klick.' : ''),
  )
}

// Netzwerkprobleme dürfen den Build nicht abbrechen.
main().catch((error) => {
  console.warn(`\nHörproben konnten nicht aktualisiert werden: ${error.message}`)
  console.warn('Der Build läuft weiter — betroffene Songs nutzen den Spotify-Player.')
})
