import { ChevronDown, Play, Route } from 'lucide-react'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { media } from '../config/media'
import { BrandMark } from './BrandMark'

gsap.registerPlugin(ScrollTrigger)

type Props = { onTrailer: () => void; onInteract: () => void }

export function Hero({ onTrailer, onInteract }: Props) {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const node = root.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.to('.hero-image', { scale: 1.14, yPercent: 8, ease: 'none', scrollTrigger: { trigger: node, start: 'top top', end: 'bottom top', scrub: 1.2 } })
      gsap.to('.hero-content', { yPercent: 36, scale: .88, opacity: .18, ease: 'none', scrollTrigger: { trigger: node, start: '15% top', end: 'bottom top', scrub: 1 } })
      gsap.to('.hero-vignette', { opacity: .95, scrollTrigger: { trigger: node, start: 'top top', end: 'bottom top', scrub: true } })
    }, node)
    return () => ctx.revert()
  }, [])

  const move = (event: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const x = (event.clientX / window.innerWidth - .5) * 10
    const y = (event.clientY / window.innerHeight - .5) * 6
    gsap.to('.hero-image', { x, y, duration: 1.5, overwrite: 'auto' })
    gsap.to('.hero-title-wrap', { x: -x * .28, y: -y * .2, duration: 1.2, overwrite: 'auto' })
  }

  return (
    <section className="hero-section" id="top" ref={root} onMouseMove={move}>
      <div className="hero-image" style={{ backgroundImage: `url(${media.images.hero})` }} />
      <div className="hero-clouds" />
      <div className="hero-police"><i /><i /></div>
      <div className="hero-vignette" />
      <div className="hero-content">
        <span className="hero-location">VICE COUNTY · LEONIDA <b>26° / 18:17</b></span>
        <div className="hero-title-wrap"><BrandMark /></div>
        <p className="hero-tagline">Everyone has something to lose.</p>
        <div className="hero-cta-row">
          <button className="cta cta-primary" onClick={() => { onTrailer(); onInteract() }}><Play size={17} fill="currentColor" /> WATCH CONCEPT TRAILER</button>
          <button className="cta cta-ghost" onClick={() => { document.getElementById('city')?.scrollIntoView({ behavior: 'smooth' }); onInteract() }}><Route size={17} /> EXPLORE VICE CITY</button>
        </div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO CROSS THE COUNTY LINE</span><ChevronDown /><span>AN ORIGINAL FAN CONCEPT</span></div>
    </section>
  )
}
