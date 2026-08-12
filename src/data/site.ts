/**
 * Zentrale Konfiguration der Seite.
 * Hier stehen alle Texte, Preise und Kontaktdaten — kein Suchen in Komponenten.
 *
 * TODO(Lezzeno): Alles mit  <-- ANPASSEN  ist ein Platzhalter und sollte
 * vor dem Livegang durch echte Angaben ersetzt werden.
 */

export const site = {
  name: 'LEZZENO',
  role: 'Mixing & Mastering Engineer',
  location: 'Remote weltweit', // <-- ANPASSEN (z.B. "Konstanz, DE — remote weltweit")

  email: 'prodbylzn@gmail.com',
  // `as string`, damit TypeScript den leeren Platzhalter nicht als
  // "immer leer" festschreibt und der Code dahinter erreichbar bleibt.
  phone: '' as string, // optional, leer lassen blendet die Zeile aus

  spotifyArtist: 'https://open.spotify.com/artist/2aH9QmfljToZSIeyDllUVH',

  /**
   * Formular-Versand ohne eigenen Server.
   * Leer lassen -> das Kontaktformular öffnet stattdessen eine vorausgefüllte E-Mail.
   * Sobald hier ein Endpoint steht, wird direkt von der Seite aus versendet.
   *
   * Eingerichtet für Web3Forms (kostenlos, kein Account nötig):
   *   1. Auf https://web3forms.com die Empfänger-Adresse eintragen
   *   2. Access Key kommt per Mail -> unten bei `formAccessKey` einsetzen
   *   3. Hier die Zeile auf 'https://api.web3forms.com/submit' setzen
   *
   * Anderer Anbieter? Dann muss der Absatz "Über das Kontaktformular" in
   * `src/components/Legal.tsx` mitgezogen werden — dort steht der Name.
   */
  formEndpoint: 'https://api.web3forms.com/submit' as string,

  /**
   * Nur für Web3Forms: der per Mail zugeschickte Access Key.
   * Der Key ist kein Geheimnis — er steht bei jedem Web3Forms-Formular im
   * Quelltext der Seite und erlaubt ausschließlich das Senden an die dort
   * hinterlegte Adresse. Bei anderen Anbietern bleibt das Feld leer.
   */
  formAccessKey: 'b8d5a608-1398-4e95-95b4-6aa3a977d230' as string,

  socials: [
    { label: 'Instagram', href: 'https://instagram.com/lez_zeno' },
    { label: 'Spotify', href: 'https://open.spotify.com/artist/2aH9QmfljToZSIeyDllUVH' },
  ],

  /**
   * Angaben für Impressum und Datenschutzerklärung.
   *
   * ALLE Felder mit [eckigen Klammern] müssen vor dem Livegang durch echte
   * Angaben ersetzt werden — ein Impressum mit Platzhaltern ist rechtlich
   * dasselbe wie gar kein Impressum.
   *
   * Pflicht ist die ladungsfähige Anschrift: ein Postfach genügt nicht, es
   * muss die Adresse sein, unter der Dani tatsächlich erreichbar ist. Wer das
   * aus Datenschutzgründen scheut, kann eine ladungsfähige Geschäftsadresse
   * mieten — die private Wohnadresse wegzulassen ist keine Option.
   */
  legal: {
    /** Voller bürgerlicher Name, nicht der Künstlername. */
    operator: '[Vorname Nachname]',
    street: '[Straße und Hausnummer]',
    city: '[PLZ Ort]',
    country: 'Deutschland',
    /** Für Rückfragen von Behörden und Betroffenen — darf dieselbe wie oben sein. */
    contactEmail: '[kontakt@deine-domain.de]',
    /** Leer lassen blendet die Zeile aus. Telefonnummer ist nicht zwingend. */
    phone: '' as string,
    /**
     * Umsatzsteuer-Identifikationsnummer nach § 27a UStG.
     * Nur eintragen, falls vorhanden — als Kleinunternehmer nach § 19 UStG
     * gibt es keine, dann bleibt das Feld leer und die Zeile verschwindet.
     */
    vatId: '' as string,
    /**
     * Verantwortlich nach § 18 Abs. 2 MStV. Nur nötig, wenn die Seite
     * journalistisch-redaktionelle Inhalte hat (Blog, Magazin). Für eine
     * reine Leistungsseite kann das leer bleiben.
     */
    contentResponsible: '' as string,
    /** Stand der Datenschutzerklärung, erscheint am Ende der Seite. */
    privacyUpdated: '[Monat JJJJ]',
  },

  /** <-- ANPASSEN: echte Zahlen eintragen, sonst diese Sektion löschen. */
  stats: [
    { value: '10+', label: 'Releases veröffentlicht' },
    { value: '48h', label: 'Ø erste Version' },
    { value: '3', label: 'Revisionen inklusive' },
    { value: '100%', label: 'Eigene Mixe & Master' },
  ],

  /** Läuft als Endlos-Laufband unter dem Hero. <-- ANPASSEN */
  credits: [
    'Deutschrap',
    'Pop',
    'Hip-Hop',
    'R&B',
    'Singer-Songwriter',
    'Electronic',
    'Indie',
    'Trap',
  ],
} as const

export type Service = {
  id: string
  name: string
  price: string
  unit: string
  summary: string
  features: string[]
  featured?: boolean
}

/** <-- ANPASSEN: Preise an dein Angebot anpassen. */
export const services: Service[] = [
  {
    id: 'mixing',
    name: 'Mixing',
    price: 'ab 149 €',
    unit: 'pro Song',
    summary:
      'Aus deinen Stems wird ein Mix, der auf Kopfhörern, im Club und im Autoradio funktioniert.',
    features: [
      'Unbegrenzte Spuren, Stems in beliebigem Format',
      'Vocal-Tuning & Timing auf Wunsch',
      '3 Revisionsrunden inklusive',
      'Instrumental- & Acapella-Version',
    ],
  },
  {
    id: 'mix-master',
    name: 'Mix & Master',
    price: 'ab 199 €',
    unit: 'pro Song',
    summary:
      'Das komplette Paket aus einer Hand — eine Person verantwortet den Sound bis zum Release.',
    features: [
      'Alles aus Mixing & Mastering',
      'Release-fertige Files für alle Plattformen',
      'Radio-Edit & Clean-Version auf Wunsch',
      'Priorisierte Bearbeitung',
      'Feedback zum Arrangement inklusive',
    ],
    featured: true,
  },
  {
    id: 'mastering',
    name: 'Mastering',
    price: 'ab 59 €',
    unit: 'pro Song',
    summary:
      'Letzter Schliff: Lautheit, Balance und Druck auf Referenzniveau — ohne den Mix kaputtzumachen.',
    features: [
      'Streaming-optimierte Lautheit (-14 LUFS)',
      'Zusätzliche Versionen: Club, Vinyl, Video',
      '2 Revisionsrunden inklusive',
      'ISRC-Einbettung auf Wunsch',
    ],
  },
]

export const process = [
  {
    step: '01',
    title: 'Anfrage & Briefing',
    text: 'Du schickst mir deinen Song plus ein paar Referenzen. Ich höre rein und melde mich innerhalb von 24 Stunden mit Einschätzung, Preis und Termin.',
  },
  {
    step: '02',
    title: 'Stems & Setup',
    text: 'Du lädst die Stems hoch — vorher bekommst du eine kurze Anleitung, damit das Material sauber ankommt. Keine Studiokenntnisse nötig.',
  },
  {
    step: '03',
    title: 'Erste Version',
    text: 'Nach durchschnittlich 48 Stunden bekommst du die erste Version über einen privaten Link. Du kommentierst direkt an der Stelle im Song, an der es hakt.',
  },
  {
    step: '04',
    title: 'Revisionen & Release',
    text: 'Wir feilen so lange, bis es sitzt. Danach bekommst du alle Formate, die du für Distribution, Radio und Social Media brauchst.',
  },
]

export const faqs = [
  {
    q: 'In welchem Format soll ich meine Stems schicken?',
    a: 'WAV oder AIFF, 24 Bit, in der Projekt-Samplerate, alle Spuren ab demselben Nullpunkt exportiert und ohne Limiter auf dem Master. Wenn das nach zu viel klingt: schick mir einfach dein Projekt, ich sage dir genau, was ich brauche.',
  },
  {
    q: 'Wie lange dauert ein Projekt?',
    a: 'Ein Mastering ist in der Regel innerhalb von 24 bis 48 Stunden fertig, ein Mix in 3 bis 5 Werktagen. Für harte Deadlines gibt es einen Express-Slot — frag einfach an.',
  },
  {
    q: 'Was, wenn mir das Ergebnis nicht gefällt?',
    a: 'Jedes Paket enthält Revisionen. Wir gehen so lange rein, bis der Song sich richtig anfühlt — und ich sage dir ehrlich, wenn ein Problem im Arrangement liegt und nicht im Mix.',
  },
  {
    q: 'Arbeitest du auch an ganzen EPs und Alben?',
    a: 'Ja. Ab drei Songs gibt es einen Paketpreis, und beim Album kommt die Abstimmung der Songs untereinander dazu — Lautheit, Klangfarbe, Pausen zwischen den Tracks.',
  },
  {
    q: 'Machst du auch Beats und Produktion?',
    a: 'Auf Anfrage. Sag in der Nachricht kurz, in welche Richtung es gehen soll, dann klären wir Umfang und Preis.',
  },
]

/** <-- ANPASSEN: durch echte Kundenstimmen ersetzen oder Sektion entfernen. */
export const testimonials = [
  {
    quote:
      'Ich hatte den Song wochenlang selbst gemixt und war blind für die Probleme. Nach zwei Tagen kam etwas zurück, das ich ohne Zögern rausschicken konnte.',
    author: 'Platzhalter',
    role: 'Artist',
  },
  {
    quote:
      'Schnell, direkt, kein Drama. Er erklärt, was er macht und warum — dadurch werden auch meine eigenen Rohmixe besser.',
    author: 'Platzhalter',
    role: 'Producer',
  },
  {
    quote:
      'Wir haben eine komplette EP über ihn laufen lassen. Alles klingt wie aus einem Guss und die Deadline stand nie zur Debatte.',
    author: 'Platzhalter',
    role: 'Band',
  },
]
