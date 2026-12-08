# Lezzeno — Mixing & Mastering

Portfolio-Seite (React 19 + Vite + Tailwind 4), live unter
[prodbylzn.com](https://prodbylzn.com). Die Seite ist statisch. Nur ein kleiner
Cloudflare Worker holt Cover und Titel serverseitig über den offenen
oEmbed-Endpoint von Spotify, siehe [`src/lib/spotify.ts`](src/lib/spotify.ts)
und [`worker/index.ts`](worker/index.ts).

<p align="center">
  <a href="https://prodbylzn.com"><img src="docs/screenshots/desktop.jpg" alt="Startseite von prodbylzn.com" width="72%"></a>
  <img src="docs/screenshots/mobile.jpg" alt="Startseite in der Handy-Ansicht" width="24%">
</p>

<details>
<summary><b>Weitere Ansichten</b>: Referenzen und Preise</summary>
<br>

![Referenzen mit Covern, die live von Spotify geladen werden](docs/screenshots/works.jpg)

![Leistungen und Preise](docs/screenshots/services.jpg)

</details>

## Entwicklung

```bash
npm install
npm run dev      # Entwicklung (Port 5173)
npm run dev:api  # Worker fuer /api parallel dazu (Port 8787)
npm run build    # Produktion -> dist/
npm run lint
```

Ohne `dev:api` laeuft die Seite lokal normal, die Karten bleiben aber ohne
Cover — der Vite-Dev-Server kennt keine Worker, und `/api` wird per Proxy an
Port 8787 durchgereicht.

## Spotify-Proxy

[`worker/index.ts`](worker/index.ts) holt Titel und Cover serverseitig bei
Spotify ab, statt den Browser direkt dorthin zu schicken. Beim Seitenaufruf
fliesst so keine Besucher-IP zu Spotify — nur wer wirklich auf einen Song ohne
eigene Hoerprobe klickt, laedt den Spotify-Player nach. Beides ist in der
Datenschutzerklaerung so beschrieben; wer den Proxy entfernt, muss den
Abschnitt 4 dort anpassen.

Der Cover-Endpunkt akzeptiert ausschliesslich Adressen auf `*.scdn.co` und
`*.spotifycdn.com`, damit er nicht als offener Bildproxy missbraucht werden
kann. Die Konfiguration steht in [`wrangler.jsonc`](wrangler.jsonc) — der Wert
von `name` muss exakt dem bestehenden Worker in Cloudflare entsprechen.

## Inhalte

| Was | Wo |
|---|---|
| Songs / Referenzen | [`src/data/works.json`](src/data/works.json) — gepflegt über `/admin` |
| Texte, Kontaktdaten, Links | [`src/data/site.ts`](src/data/site.ts) |
| Hörproben (MP3) | `public/audio/` |

Die Anleitung für Dani liegt in [`ANLEITUNG.md`](ANLEITUNG.md).

## Deployment — Cloudflare Workers

Die Seite läuft als Cloudflare Worker mit Static Assets (`prodbylznhomepage`),
erreichbar unter [prodbylzn.com](https://prodbylzn.com) und `www.prodbylzn.com`.
Der Worker liefert die gebauten Dateien aus `dist/` direkt aus und wird nur für
`/api/*` (den Spotify-Proxy) selbst ausgeführt. Alle übrigen Adressen kosten
keine Worker-Laufzeit.

Gebaut und deployt wird über **Workers Builds**: Das Repo ist mit dem Worker
verbunden, und jeder Push auf `main` löst `npm run build` und anschließend
`wrangler deploy` aus. Darauf baut das CMS auf, denn jede gespeicherte Änderung
ist ein Commit und damit automatisch ein neues Deployment. Den Status zeigt der
Check „Workers Builds“ am Commit oder das Cloudflare-Dashboard unter
Workers & Pages → `prodbylznhomepage` → Builds.

Die komplette Konfiguration steht in [`wrangler.jsonc`](wrangler.jsonc):

- `routes` legt beide Domains als Custom Domains an. DNS-Eintrag und Zertifikat
  erstellt Cloudflare selbst, weil die Zone `prodbylzn.com` im selben Konto liegt.
- `assets.not_found_handling: single-page-application` liefert für unbekannte
  Pfade die Startseite statt einer 404 aus.
- `assets.run_worker_first: ["/api/*"]` schickt nur API-Aufrufe an den Worker.

Manuell deployen geht mit `npm run build && npx wrangler deploy`. Im
Normalbetrieb ist das nicht nötig.

## Redaktionsoberfläche (`/admin`)

[Sveltia CMS](https://github.com/sveltia/sveltia-cms), konfiguriert in
[`public/admin/config.yml`](public/admin/config.yml). Es läuft vollständig im
Browser und schreibt Änderungen als Commit nach `src/data/works.json`; Cloudflare
baut daraufhin neu. Kein Server, keine Datenbank, jede Änderung in der
Git-Historie.

Der Login läuft zunächst über ein persönliches Zugriffstoken („Sign In with
Token"), das kein zusätzliches Hosting braucht. Komfortabler ist der Login per
GitHub-Button: dafür den Worker
[sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) bei Cloudflare
deployen, eine GitHub OAuth App mit der dort dokumentierten Callback-URL anlegen
und die Worker-URL in `config.yml` als `base_url` eintragen.

## Kontaktformular

`formEndpoint` in [`src/data/site.ts`](src/data/site.ts) ist noch leer — das
Formular fällt deshalb auf `mailto:` zurück. Für echten Versand einen Endpoint
von Formspree oder Web3Forms eintragen (Gratis-Tarife reichen aus).
