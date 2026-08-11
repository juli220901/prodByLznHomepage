import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Works } from './components/Works'
import { Services } from './components/Services'
import { Process } from './components/Process'
import { About } from './components/About'
import { Testimonials } from './components/Testimonials'
import { Faq } from './components/Faq'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { PlayerBar } from './components/PlayerBar'
import { Impressum, Datenschutz } from './components/Legal'
import { useAudio } from './hooks/useAudio'
import { useHashRoute } from './hooks/useHashRoute'
import { legalRoutes } from './data/routes'
import type { Work } from './data/works'

export default function App() {
  const [activeWork, setActiveWork] = useState<Work | null>(null)
  const audio = useAudio()
  const legalPage = useHashRoute(legalRoutes)

  const handlePlay = (work: Work) => {
    // Erneuter Klick auf den laufenden Song: pausieren statt neu starten.
    if (activeWork?.url === work.url) {
      if (work.audio) audio.toggle()
      else setActiveWork(null)
      return
    }

    setActiveWork(work)
    // Muss synchron im Klick-Handler passieren, sonst blockt der Browser.
    if (work.audio) audio.play(work.audio)
    else audio.stop()
  }

  const handleClose = () => {
    audio.stop()
    setActiveWork(null)
  }

  // Rechtsseiten ersetzen die Startseite komplett — ohne Navigation und ohne
  // Player, damit nichts vom Text ablenkt und die Pflichtangaben ohne Umwege
  // erreichbar sind.
  if (legalPage) {
    return (
      <>
        {legalPage === 'impressum' ? <Impressum /> : <Datenschutz />}
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <Works
          activeWork={activeWork}
          playing={audio.playing}
          onPlay={handlePlay}
        />
        <Services />
        <Process />
        <About />
        <Testimonials />
        <Faq />
        <Contact />
      </main>

      <Footer />

      <PlayerBar
        work={activeWork}
        playing={audio.playing}
        position={audio.position}
        duration={audio.duration}
        onToggle={audio.toggle}
        onSeek={audio.seek}
        onClose={handleClose}
      />

      {/* Platz, damit der Player nichts am Seitenende verdeckt */}
      {activeWork && <div className="h-28" aria-hidden />}
    </>
  )
}
