import { useEffect, useState } from 'react'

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

  useEffect(() => {
    const onChange = () => {
      setRoute(read)
      // Beim Wechsel auf eine Unterseite oben anfangen — sonst behält der
      // Browser die Scrollposition der Hauptseite bei.
      window.scrollTo({ top: 0 })
    }

    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
    // `routes` ist eine Konstante aus dem Modulscope, daher keine Abhängigkeit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return route
}
