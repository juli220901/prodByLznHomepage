# Lezzeno — Mixing & Mastering

Statische Portfolio-Seite (React 19 + Vite + Tailwind 4). Kein Backend: Cover,
Titel und der Player kommen zur Laufzeit über den offenen oEmbed-Endpoint von
Spotify, siehe [`src/lib/spotify.ts`](src/lib/spotify.ts).

```bash
npm install
npm run dev      # Entwicklung
npm run build    # Produktion -> dist/
npm run lint
```

## Inhalte

| Was | Wo |
|---|---|
| Songs / Referenzen | [`src/data/works.json`](src/data/works.json) — gepflegt über `/admin` |
| Texte, Kontaktdaten, Links | [`src/data/site.ts`](src/data/site.ts) |
| Hörproben (MP3) | `public/audio/` |

Die Anleitung für Dani liegt in [`ANLEITUNG.md`](ANLEITUNG.md).

## Deployment — Cloudflare Pages

Statisches Hosting genügt, ein Server wird nicht gebraucht. Cloudflare Pages ist
kostenlos, ohne Traffic-Limit, und baut bei jedem Push automatisch neu — Letzteres
ist die Voraussetzung dafür, dass das CMS funktioniert.

1. Repository auf GitHub anlegen und pushen.
2. In Cloudflare unter Workers & Pages ein Pages-Projekt mit dem Repo verbinden.
3. Build-Command `npm run build`, Output-Verzeichnis `dist`.
4. Domain unter Custom domains hinzufügen. Am einfachsten mit den Nameservern des
   Registrars auf Cloudflare umgestellt — dann funktioniert auch die Domain ohne
   `www` direkt. HTTPS wird automatisch eingerichtet.

Die Domain kann bei einem beliebigen Registrar liegen (INWX, Netcup, Strato).
Ein Hosting-Paket bei Strato oder IONOS wird daneben **nicht** benötigt.

## Redaktionsoberfläche (`/admin`)

[Sveltia CMS](https://github.com/sveltia/sveltia-cms), konfiguriert in
[`public/admin/config.yml`](public/admin/config.yml). Es läuft vollständig im
Browser und schreibt Änderungen als Commit nach `src/data/works.json`; Cloudflare
baut daraufhin neu. Kein Server, keine Datenbank, jede Änderung in der
Git-Historie.

**Vor dem ersten Einsatz** in `config.yml` das Feld `repo` auf den echten
GitHub-Pfad setzen.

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
