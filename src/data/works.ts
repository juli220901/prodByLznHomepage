/**
 * Portfolio / Referenzen.
 *
 * Cover, Songtitel und der abspielbare Player kommen zur Laufzeit direkt von
 * Spotify — es reicht, die Spotify-URL einzutragen. Kein API-Key, kein Backend.
 * `title` und `artist` hier sind nur der Fallback, falls Spotify mal nicht
 * antwortet (Offline, Adblocker), und werden sonst überschrieben.
 *
 * Die Songs selbst stehen in `works.json`, damit Dani sie über die Oberfläche
 * unter /admin pflegen kann. Wer die JSON-Struktur ändert, muss
 * `public/admin/config.yml` mitziehen — sonst passen Formular und Datei nicht
 * mehr zusammen.
 *
 * Neuen Song von Hand hinzufügen:
 *   Spotify -> Song -> "..." -> Teilen -> Songlink kopieren -> in works.json eintragen.
 */

import data from './works.json'

export type Work = {
  /** Spotify-Track-URL oder -URI. Auch Alben/Playlists funktionieren. */
  url: string
  /**
   * Optionale eigene Hörprobe, z.B. '/audio/augen-rot.mp3'
   * (Datei nach public/audio/ legen).
   *
   * Dringend empfohlen: Nur damit startet der Song mit EINEM Klick. Browser
   * verbieten es, ein fremdes iframe per Skript zu starten — beim
   * Spotify-Player muss der Besucher sonst unten noch einmal auf Play
   * drücken. 20–30 Sekunden Ausschnitt als MP3 (192 kbps) reichen völlig.
   */
  audio?: string
  /** Fallback-Titel, falls Spotify nicht erreichbar ist. */
  title: string
  artist: string
  /** Was du an dem Song gemacht hast — wird als Badge auf der Karte angezeigt. */
  role: 'Mix & Master' | 'Mixing' | 'Mastering' | 'Produktion'
  year?: number
  /** Hebt den Song im Grid größer hervor (empfohlen: 2 Stück). */
  featured?: boolean
}

/**
 * Halb ausgefüllte Einträge aussortieren: Das CMS legt beim Klick auf "Neu"
 * einen leeren Song an. Ohne Spotify-URL gibt es weder Cover noch Player, die
 * Karte bliebe also leer — dann lieber gar nicht anzeigen.
 */
export const works: Work[] = (data.works as Work[]).filter((work) => work.url)
