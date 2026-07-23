import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'
import './upgrade.css'
import { CharacterDossiers } from './components/CharacterDossiers'
import { CityExplorer } from './components/CityExplorer'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navigation } from './components/Navigation'
import { NewsWall } from './components/NewsWall'
import { OpeningSequence } from './components/OpeningSequence'
import { TrailerSection } from './components/TrailerSection'
import { WorldStats } from './components/WorldStats'
import { useSoundscape } from './hooks/useSoundscape'

const VehicleShowroom = lazy(() => import('./components/VehicleShowroom').then((module) => ({ default: module.VehicleShowroom })))
gsap.registerPlugin(ScrollTrigger)

function DeferredVehicleShowroom({ onInteract }: { onInteract: () => void }) {
  const gate = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const node = gate.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setReady(true); observer.disconnect() }
    }, { rootMargin: '800px 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div ref={gate}>{ready ? <Suspense fallback={<section id="vehicles" className="garage-loading"><span>OPENING GARAGE / 正在打开车库 / 04</span></section>}><VehicleShowroom onInteract={onInteract} /></Suspense> : <section id="vehicles" className="garage-loading"><span>GARAGE STANDBY / 车库待命 / 04</span></section>}</div>
}

function App() {
  const [intro, setIntro] = useState(() => sessionStorage.getItem('vice-intro-played') !== 'true')
  const [trailer, setTrailer] = useState(false)
  const { enabled, toggle, click } = useSoundscape({ trailerActive: trailer })
  const closeTrailer = useCallback(() => setTrailer(false), [])

  useEffect(() => {
    document.documentElement.classList.toggle('intro-active', intro)
    return () => document.documentElement.classList.remove('intro-active')
  }, [intro])

  useEffect(() => {
    if (intro || !window.location.hash) return
    const timer = window.setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView(), 120)
    return () => window.clearTimeout(timer)
  }, [intro])

  useEffect(() => {
    if (intro || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.section-header').forEach((header) => {
        const parts = header.querySelectorAll('.section-index, .eyebrow, h2, p')
        gsap.from(parts, { y: 70, clipPath: 'inset(0 0 100% 0)', opacity: .15, duration: .95, stagger: .09, ease: 'power3.out', scrollTrigger: { trigger: header, start: 'top 82%', once: true } })
      })
      gsap.utils.toArray<HTMLElement>('.news-card').forEach((card, index) => {
        gsap.from(card, { y: 60 + (index % 2) * 35, rotate: index % 2 ? 1.5 : -1.5, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 90%', once: true } })
      })
    })
    return () => ctx.revert()
  }, [intro])

  return (
    <div className="site-shell">
      {intro && <OpeningSequence onComplete={() => setIntro(false)} />}
      <Navigation soundEnabled={enabled} onSoundToggle={toggle} onInteract={click} />
      <main>
        <Hero onTrailer={() => setTrailer(true)} onInteract={click} />
        <CityExplorer />
        <CharacterDossiers onInteract={click} />
        <NewsWall />
        <DeferredVehicleShowroom onInteract={click} />
        <WorldStats />
        <TrailerSection open={trailer} onOpen={() => { setTrailer(true); click() }} onClose={closeTrailer} />
      </main>
      <Footer onInteract={click} />
      <div className="site-grain" aria-hidden="true" />
    </div>
  )
}

export default App
