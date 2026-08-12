import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Loader2, Mail, MapPin, Phone } from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { services, site } from '../data/site'

type Status = 'idle' | 'sending' | 'success' | 'error'

const fieldClass =
  'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-ink-500 transition-colors focus:border-flame-500/60 focus:bg-white/5 focus:outline-none'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    // Honeypot: Bots füllen unsichtbare Felder aus, Menschen nicht.
    if (data.get('website')) return

    const payload = Object.fromEntries(data.entries()) as Record<string, string>
    // Die Spam-Falle ist ausgewertet und hat in der Benachrichtigungsmail nichts zu suchen.
    delete payload.website

    // Ohne konfigurierten Endpoint: vorausgefüllte E-Mail öffnen.
    if (!site.formEndpoint) {
      const body = [
        `Name: ${payload.name}`,
        `E-Mail: ${payload.email}`,
        `Projekt: ${payload.service}`,
        `Links: ${payload.links || '—'}`,
        `Deadline: ${payload.deadline || '—'}`,
        '',
        payload.message,
      ].join('\n')

      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Anfrage ${payload.service} — ${payload.name}`,
      )}&body=${encodeURIComponent(body)}`

      setStatus('success')
      form.reset()
      return
    }

    setStatus('sending')
    setError('')

    // Web3Forms erwartet den Access Key im Body und nutzt `subject` als
    // Betreff der Benachrichtigungsmail. Andere Anbieter ignorieren beides.
    if (site.formAccessKey) payload.access_key = site.formAccessKey
    payload.subject = `Anfrage ${payload.service} — ${payload.name}`

    try {
      const response = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) throw new Error(`Status ${response.status}`)

      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
      setError(
        `Der Versand hat nicht geklappt. Schreib mir bitte direkt an ${site.email} — ich melde mich schnell.`,
      )
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-60 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-flame-500/12 blur-[150px]"
      />

      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Linke Spalte: Ansprache + direkte Kontaktwege */}
          <div>
            <Reveal>
              <p className="mb-4 flex items-center gap-3 font-display text-xs font-medium tracking-[0.25em] text-flame-400 uppercase">
                <span className="h-px w-8 bg-flame-500/60" />
                Kontakt
              </p>
              <h2 className="font-display text-4xl leading-[1.05] font-bold sm:text-5xl">
                Schick mir <span className="text-ink-500">deinen Song.</span>
              </h2>
              <p className="mt-6 leading-relaxed text-ink-300">
                Antwort innerhalb von 24 Stunden — mit ehrlicher Einschätzung, Preis und Termin.
                Unverbindlich, und wenn ich nicht der Richtige für dein Projekt bin, sage ich dir
                das auch.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-10 space-y-1">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="group flex items-center gap-4 rounded-xl px-4 py-4 transition-colors hover:bg-white/5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 text-flame-400">
                      <Mail size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs tracking-wider text-ink-500 uppercase">
                        E-Mail
                      </span>
                      <span className="block truncate transition-colors group-hover:text-flame-400">
                        {site.email}
                      </span>
                    </span>
                  </a>
                </li>

                {site.phone && (
                  <li>
                    <a
                      href={`tel:${site.phone.replace(/\s/g, '')}`}
                      className="group flex items-center gap-4 rounded-xl px-4 py-4 transition-colors hover:bg-white/5"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 text-flame-400">
                        <Phone size={18} />
                      </span>
                      <span>
                        <span className="block text-xs tracking-wider text-ink-500 uppercase">
                          Telefon
                        </span>
                        <span className="block transition-colors group-hover:text-flame-400">
                          {site.phone}
                        </span>
                      </span>
                    </a>
                  </li>
                )}

                <li className="flex items-center gap-4 px-4 py-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 text-flame-400">
                    <MapPin size={18} />
                  </span>
                  <span>
                    <span className="block text-xs tracking-wider text-ink-500 uppercase">
                      Standort
                    </span>
                    <span className="block">{site.location}</span>
                  </span>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3 px-4">
                {site.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-sm text-ink-300 transition-colors hover:border-white/30 hover:text-white"
                  >
                    {social.label}
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Rechte Spalte: Formular */}
          <Reveal delay={0.15}>
            <div className="rounded-3xl border border-white/10 bg-ink-900/60 p-6 backdrop-blur-sm sm:p-9">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[440px] flex-col items-center justify-center text-center"
                >
                  <span className="mb-6 grid h-16 w-16 place-items-center rounded-full bg-flame-500 text-white">
                    <Check size={30} />
                  </span>
                  <h3 className="font-display text-2xl font-bold">Anfrage unterwegs</h3>
                  <p className="mt-3 max-w-sm text-ink-300">
                    {site.formEndpoint
                      ? 'Danke! Ich höre mir dein Material an und melde mich innerhalb von 24 Stunden.'
                      : 'Dein E-Mail-Programm sollte sich mit der fertigen Nachricht geöffnet haben. Schick sie einfach ab.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-8 text-sm text-flame-400 underline underline-offset-4 hover:text-flame-300"
                  >
                    Weitere Anfrage senden
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Spam-Falle — für Menschen unsichtbar */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden
                    className="absolute -left-[9999px] h-0 w-0 opacity-0"
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-sm text-ink-300">
                        Name / Künstlername *
                      </label>
                      <input
                        id="name"
                        name="name"
                        required
                        placeholder="Wie darf ich dich nennen?"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm text-ink-300">
                        E-Mail *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="du@beispiel.de"
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="service" className="mb-2 block text-sm text-ink-300">
                        Was brauchst du? *
                      </label>
                      <select id="service" name="service" required defaultValue="" className={fieldClass}>
                        <option value="" disabled>
                          Bitte auswählen
                        </option>
                        {services.map((service) => (
                          <option key={service.id} value={service.name} className="bg-ink-900">
                            {service.name}
                          </option>
                        ))}
                        <option value="EP / Album" className="bg-ink-900">
                          EP / Album
                        </option>
                        <option value="Etwas anderes" className="bg-ink-900">
                          Etwas anderes
                        </option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="deadline" className="mb-2 block text-sm text-ink-300">
                        Deadline
                      </label>
                      <input
                        id="deadline"
                        name="deadline"
                        placeholder="z.B. Release am 12.09."
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="links" className="mb-2 block text-sm text-ink-300">
                      Link zum Song oder zu Referenzen
                    </label>
                    <input
                      id="links"
                      name="links"
                      placeholder="Dropbox, WeTransfer, Spotify …"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm text-ink-300">
                      Worum geht&apos;s? *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Erzähl kurz von deinem Song: Genre, wie weit er ist und wie er am Ende klingen soll."
                      className={`${fieldClass} resize-y`}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-flame-500 py-4 font-medium text-white transition-all hover:bg-flame-400 hover:shadow-[0_0_40px_-8px] hover:shadow-flame-500/70 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Wird gesendet …
                      </>
                    ) : (
                      <>
                        Anfrage senden
                        <ArrowUpRight
                          size={18}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs leading-relaxed text-ink-500">
                    Deine Angaben nutze ich ausschließlich zur Beantwortung deiner Anfrage.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
