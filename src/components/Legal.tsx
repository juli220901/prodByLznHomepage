/**
 * Impressum und Datenschutzerklärung.
 *
 * ACHTUNG — das hier ist eine sorgfältig gebaute Vorlage, aber keine
 * Rechtsberatung. Sie deckt genau das ab, was diese Seite technisch tut
 * (Cloudflare-Hosting, Spotify-Einbindung, optionales Kontaktformular,
 * lokal ausgelieferte Schriften). Sobald etwas dazukommt — Analytics,
 * Newsletter, Terminbuchung, Pixel von Meta — muss die Erklärung erweitert
 * werden. Vor dem Livegang bitte einmal anwaltlich prüfen lassen.
 *
 * Die persönlichen Angaben stehen gesammelt in `site.legal`.
 */

import { ArrowLeft } from 'lucide-react'
import { site } from '../data/site'

/** Noch nicht ausgefüllte Felder erkennt man an den eckigen Klammern. */
const isPlaceholder = (value: string) => value.includes('[')

const hasPlaceholders = Object.values(site.legal).some(
  (value) => typeof value === 'string' && isPlaceholder(value),
)

function Layout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen py-28 sm:py-36">
      <div className="container-x max-w-3xl">
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-sm text-ink-500 transition-colors hover:text-flame-400"
        >
          <ArrowLeft size={15} />
          Zurück zur Startseite
        </a>

        <h1 className="mt-8 font-display text-4xl leading-[1.05] font-bold sm:text-5xl">{title}</h1>

        {hasPlaceholders && (
          <p className="mt-8 rounded-xl border border-flame-500/40 bg-flame-500/10 px-5 py-4 text-sm text-flame-300">
            <strong className="font-semibold">Diese Seite ist noch nicht vollständig.</strong>{' '}
            Angaben in eckigen Klammern sind Platzhalter und müssen vor der Veröffentlichung durch
            echte Daten ersetzt werden.
          </p>
        )}

        <div className="mt-12 space-y-10 text-ink-300 [&_a]:text-flame-400 [&_a:hover]:underline [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink-100 [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-ink-100 [&_li]:leading-relaxed [&_p]:mt-3 [&_p]:leading-relaxed [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}
        </div>
      </div>
    </main>
  )
}

export function Impressum() {
  const { legal } = site

  return (
    <Layout title="Impressum">
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          {legal.operator}
          <br />
          {legal.street}
          <br />
          {legal.city}
          <br />
          {legal.country}
        </p>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>
          E-Mail: <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>
          {legal.phone && (
            <>
              <br />
              Telefon: {legal.phone}
            </>
          )}
        </p>
      </section>

      {legal.vatId && (
        <section>
          <h2>Umsatzsteuer-Identifikationsnummer</h2>
          <p>Gemäß § 27a Umsatzsteuergesetz: {legal.vatId}</p>
        </section>
      )}

      {legal.contentResponsible && (
        <section>
          <h2>Redaktionell verantwortlich</h2>
          <p>Gemäß § 18 Abs. 2 MStV: {legal.contentResponsible}</p>
        </section>
      )}

      <section>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </section>

      <section>
        <h2>Haftung für Inhalte</h2>
        <p>
          Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten
          nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als
          Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
          Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
          Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von
          Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche
          Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung
          möglich. Bei Bekanntwerden entsprechender Rechtsverletzungen entfernen wir diese Inhalte
          umgehend.
        </p>
      </section>

      <section>
        <h2>Haftung für Links</h2>
        <p>
          Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
          Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
          Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der
          Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf
          mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren zum Zeitpunkt der
          Verlinkung nicht erkennbar. Bei Bekanntwerden von Rechtsverletzungen entfernen wir
          derartige Links umgehend.
        </p>
      </section>

      <section>
        <h2>Urheberrecht</h2>
        <p>
          Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen
          dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art
          der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen
          Zustimmung des jeweiligen Autors bzw. Erstellers.
        </p>
        <p>
          Die auf dieser Seite eingebundenen Musikaufnahmen sowie die zugehörigen Cover werden über
          den offiziellen Dienst von Spotify wiedergegeben. Die Rechte daran liegen bei den
          jeweiligen Künstlerinnen und Künstlern, Labels und Rechteinhabern.
        </p>
      </section>
    </Layout>
  )
}

export function Datenschutz() {
  const { legal } = site

  return (
    <Layout title="Datenschutzerklärung">
      <section>
        <h2>1. Verantwortlicher</h2>
        <p>
          Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der
          Datenschutz-Grundverordnung (DSGVO) ist:
        </p>
        <p>
          {legal.operator}
          <br />
          {legal.street}
          <br />
          {legal.city}
          <br />
          {legal.country}
          <br />
          E-Mail: <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>
        </p>
      </section>

      <section>
        <h2>2. Hosting und Server-Logfiles</h2>
        <p>
          Diese Website wird bei der Cloudflare Inc., 101 Townsend St., San Francisco, CA 94107,
          USA, gehostet. Cloudflare verarbeitet dabei personenbezogene Daten in unserem Auftrag; es
          besteht ein Auftragsverarbeitungsvertrag nach Art. 28 DSGVO. Eine Übermittlung in die USA
          wird auf die Standardvertragsklauseln der EU-Kommission sowie die Zertifizierung nach dem
          EU-US Data Privacy Framework gestützt.
        </p>
        <p>
          Beim Aufruf der Website erhebt der Server automatisch Informationen, die Ihr Browser
          übermittelt:
        </p>
        <ul>
          <li>aufgerufene Adresse und übertragene Datenmenge</li>
          <li>Datum und Uhrzeit des Zugriffs</li>
          <li>verwendeter Browser und dessen Version</li>
          <li>verwendetes Betriebssystem</li>
          <li>IP-Adresse</li>
        </ul>
        <p>
          Diese Daten sind technisch erforderlich, um die Website auszuliefern, ihre Stabilität zu
          gewährleisten und Angriffe abzuwehren. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO;
          unser berechtigtes Interesse liegt im sicheren und störungsfreien Betrieb der Website.
          Eine Zusammenführung dieser Daten mit anderen Datenquellen findet nicht statt.
        </p>
      </section>

      <section>
        <h2>3. Kontaktaufnahme</h2>
        <h3>Per E-Mail</h3>
        <p>
          Wenn Sie uns per E-Mail kontaktieren, werden Ihre Angaben zur Bearbeitung der Anfrage und
          für den Fall von Anschlussfragen gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
          DSGVO, soweit die Anfrage auf den Abschluss eines Vertrages gerichtet ist, im Übrigen Art.
          6 Abs. 1 lit. f DSGVO aufgrund unseres berechtigten Interesses an der Beantwortung von
          Anfragen. Die Daten werden gelöscht, sobald sie für den Zweck der Verarbeitung nicht mehr
          erforderlich sind und keine gesetzlichen Aufbewahrungsfristen entgegenstehen.
        </p>

        {/*
          Der Anbieter muss namentlich genannt werden — "ein externer Dienstleister"
          genügt der DSGVO nicht. Wer den Formular-Anbieter wechselt, muss diesen
          Absatz mitziehen (siehe Kommentar bei `formEndpoint` in src/data/site.ts).
        */}
        {site.formEndpoint && (
          <>
            <h3>Über das Kontaktformular</h3>
            <p>
              Für den Versand des Kontaktformulars nutzen wir den Dienst Web3Forms (
              <a href="https://web3forms.com" target="_blank" rel="noreferrer">
                web3forms.com
              </a>
              ). Der Anbieter nimmt die eingegebenen Daten in unserem Auftrag entgegen und leitet
              sie als E-Mail an uns weiter. Übermittelt werden die von Ihnen ausgefüllten
              Formularfelder sowie Ihre IP-Adresse. Der Anbieter verarbeitet die Daten
              ausschließlich zur Zustellung Ihrer Nachricht und speichert die Inhalte nach eigenen
              Angaben nicht dauerhaft. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO.
              Einzelheiten finden Sie in der Datenschutzerklärung des Anbieters.
            </p>
            <p>
              Wenn Sie diese Übermittlung vermeiden möchten, erreichen Sie uns jederzeit direkt per
              E-Mail an {site.email}.
            </p>
          </>
        )}
      </section>

      <section>
        <h2>4. Musikwiedergabe und Spotify</h2>
        <p>
          Songtitel und Coverbilder unserer Referenzen stammen von Spotify, werden aber{' '}
          <strong className="font-semibold text-ink-100">nicht direkt von Ihrem Browser</strong>{' '}
          abgerufen: Die Anfrage stellt unser eigener Server, der die Daten zwischenspeichert und an
          Sie ausliefert. Beim bloßen Aufruf dieser Website entsteht deshalb keine Verbindung
          zwischen Ihrem Gerät und Spotify, und es wird keine IP-Adresse dorthin übermittelt. Auch
          die Hörproben liegen auf unserem eigenen Server.
        </p>
        <p>
          Eine Verbindung zu Spotify entsteht ausschließlich dann, wenn Sie einen Song anklicken,
          für den keine eigene Hörprobe hinterlegt ist. In diesem Fall wird der offizielle Player
          der Spotify AB, Regeringsgatan 19, 111 53 Stockholm, Schweden, als eingebetteter Rahmen
          nachgeladen. Spotify erhält dann Ihre IP-Adresse, kann Cookies setzen und weitere Daten
          verarbeiten, insbesondere wenn Sie gleichzeitig in Ihrem Spotify-Konto angemeldet sind;
          eine Übermittlung in die USA ist dabei nicht ausgeschlossen. Da dies erst auf Ihre
          ausdrückliche Handlung hin geschieht, stützen wir die Verarbeitung auf Art. 6 Abs. 1 lit.
          a DSGVO.
        </p>
        <p>
          Auf den Umfang der Datenverarbeitung durch Spotify haben wir keinen Einfluss. Einzelheiten
          entnehmen Sie der Datenschutzerklärung von Spotify:{' '}
          <a href="https://www.spotify.com/de/legal/privacy-policy/" target="_blank" rel="noreferrer">
            spotify.com/de/legal/privacy-policy
          </a>
          .
        </p>
      </section>

      <section>
        <h2>5. Speicherung im Browser</h2>
        <p>
          Diese Website setzt keine Cookies zu Analyse- oder Werbezwecken. Zur Zwischenspeicherung
          der von Spotify abgerufenen Titel- und Coverdaten wird der Sitzungsspeicher
          (sessionStorage) Ihres Browsers genutzt. Diese Daten verbleiben ausschließlich auf Ihrem
          Gerät, werden nicht an uns übertragen und beim Schließen des Browser-Tabs automatisch
          gelöscht. Da dieser Zugriff für den von Ihnen gewünschten Dienst unbedingt erforderlich
          ist, erfolgt er auf Grundlage von § 25 Abs. 2 Nr. 2 TDDDG.
        </p>
      </section>

      <section>
        <h2>6. Schriftarten</h2>
        <p>
          Die verwendeten Schriftarten werden direkt von unserem Server ausgeliefert. Eine
          Verbindung zu Servern von Google oder anderen Anbietern findet dabei nicht statt, es
          werden keine Daten an Dritte übertragen.
        </p>
      </section>

      <section>
        <h2>7. Ihre Rechte</h2>
        <p>Ihnen stehen gegenüber uns folgende Rechte hinsichtlich Ihrer personenbezogenen Daten zu:</p>
        <ul>
          <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
          <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
          <li>Recht auf Löschung (Art. 17 DSGVO)</li>
          <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
        </ul>
        <p>
          Zur Ausübung genügt eine formlose Nachricht an{' '}
          <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>.
        </p>
        <p>
          Unabhängig davon steht Ihnen nach Art. 77 DSGVO ein Beschwerderecht bei einer
          Datenschutz-Aufsichtsbehörde zu, insbesondere in dem Mitgliedstaat Ihres gewöhnlichen
          Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes.
        </p>
      </section>

      <section>
        <h2>8. Verschlüsselung</h2>
        <p>
          Diese Website nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Eine
          verschlüsselte Verbindung erkennen Sie am Schloss-Symbol in der Adresszeile Ihres
          Browsers. Bei aktiver Verschlüsselung können die Daten, die Sie an uns übermitteln, nicht
          von Dritten mitgelesen werden.
        </p>
      </section>

      <p className="border-t border-white/8 pt-6 text-sm text-ink-500">
        Stand: {legal.privacyUpdated}
      </p>
    </Layout>
  )
}
