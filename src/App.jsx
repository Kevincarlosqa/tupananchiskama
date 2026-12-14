import { useEffect, useState } from 'react'
import { initSmoothScroll, ScrollTrigger } from './lib/motion'
import Preloader from './components/Preloader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Manifesto from './components/Manifesto'
import Founder from './components/Founder'
import Impact from './components/Impact'
import Missions from './components/Missions'
import MapSection from './components/MapSection'
import NextMission from './components/NextMission'
import Help from './components/Help'
import Volunteer from './components/Volunteer'
import Gallery from './components/Gallery'
import Blog from './components/Blog'
import Testimonials from './components/Testimonials'
import Donors from './components/Donors'
import Faq from './components/Faq'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'
import MobileDock from './components/MobileDock'
import Cursor from './components/Cursor'
import Toast from './components/Toast'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => initSmoothScroll(), [])

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <Nav />
      <main id="contenido">
        <Hero ready={ready} />
        <Marquee />
        <Manifesto />
        <Founder />
        <Impact />
        <Missions />
        <MapSection />
        <NextMission />
        <Help />
        <Volunteer />
        <Gallery />
        <Testimonials />
        <Blog />
        <Donors />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileDock />
      <Toast />
    </>
  )
}
