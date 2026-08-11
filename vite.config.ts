import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Liefert /admin auch im Entwicklungsserver die Redaktionsoberfläche.
 *
 * Vite beantwortet Verzeichnisaufrufe sonst mit der Startseite der React-App
 * (SPA-Fallback), sodass unter /admin lokal die falsche Seite erscheint.
 * Statische Hoster wie Cloudflare Pages liefern dort von sich aus die
 * index.html des Ordners — dieses Plugin gleicht die Entwicklung daran an,
 * damit lokal dasselbe zu sehen ist wie später live.
 */
function adminVerzeichnisAusliefern(): Plugin {
  return {
    name: 'admin-verzeichnis-ausliefern',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) {
          const [pfad, query = ''] = req.url.split('?')
          if (pfad === '/admin' || pfad === '/admin/') {
            req.url = `/admin/index.html${query ? `?${query}` : ''}`
          }
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), adminVerzeichnisAusliefern()],

  server: {
    proxy: {
      // Der Vite-Dev-Server kennt keine Worker. Damit Cover und Titel auch
      // lokal erscheinen, muss parallel `npm run dev:api` laufen — das startet
      // den Worker unter Port 8787. Ohne ihn bleiben die Karten ohne Cover,
      // die Seite funktioniert davon abgesehen normal weiter.
      '/api': 'http://localhost:8787',
    },
  },
})
