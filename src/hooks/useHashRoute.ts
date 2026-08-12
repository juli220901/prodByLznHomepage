import { useEffect, useRef, useState } from 'react'

/**
 * Minimaler Router über den URL-Hash.
 *
 * Die Seite ist ein Einzelseiten-Layout mit Ankernavigation (#works, #kontakt).
 * Impressum und Datenschutz sind die einzigen echten Unterseiten — dafür eine
 * Router-Bibliothek einzubauen wäre unverhältnismäßig. Alles, was nicht in
 * `routes` steht, gilt weiterhin als Ankersprung auf der Hauptseite.
 */
export function useHashRoute<T extends string>(routes: readonly T[]): T | null {
  const read = () => {
    const hash = window.location.hash.replace(/^#/, '')
    return (routes as readonly string[]).includes(hash) ? (hash as T) : null
  }

  const [route, setRoute] = useState<T | null>(read)
  const letzte = useRef<T | null>(route)

  useEffect(() => {
    const onChange = () => {
      const naechste = read()
      setRoute(naechste)

      // Nur beim echten Seitenwechsel oben anfangen — sonst behält der Browser
      // die Scrollposition der Hauptseite bei.
      //
      // Wichtig: Ankersprünge wie #works oder #process lösen dasselbe Ereignis
      // aus. Würde hier auch dann gescrollt, bräche dieser Scroll den Sprung
      // des Browsers ab (html hat scroll-behavior: smooth) und die Seite ginge
      // bei jedem Klick in der Navigation wieder nach oben.
      if (naechste !== letzte.current) {
        letzte.current = naechste
        window.scrollTo({ top: 0 })
      }
    }

    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
    // `routes` ist eine Konstante aus dem Modulscope, daher keine Abhängigkeit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return route
}
