/**
 * Die einzigen Hash-Adressen, die eine eigene Seite öffnen statt zu einem
 * Abschnitt der Startseite zu springen.
 */
export const legalRoutes = ['impressum', 'datenschutz'] as const

export type LegalRoute = (typeof legalRoutes)[number]
