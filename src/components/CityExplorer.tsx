import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { districts } from '../data/content'
import { SectionHeader } from './SectionHeader'

gsap.registerPlugin(ScrollTrigger)

export function CityExplorer() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const section = root.current
    const rail = track.current
    if (!section || !rail || window.matchMedia('(max-width: 800px), (prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.to(rail, {
        x: () => -(rail.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${rail.scrollWidth - window.innerWidth}`, pin: true, scrub: 1, invalidateOnRefresh: true },
      })
      gsap.utils.toArray<HTMLElement>('.district-card').forEach((card) => {
        gsap.fromTo(card.querySelector('.district-visual'), { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: undefined, start: 'left right', end: 'right left', scrub: true } })
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section id="city" className="city-section" ref={root}>
      <div className="city-sticky-head">
        <SectionHeader index="01" label="THE WORLD" title={<>Six ways to <em>lose yourself.</em></>} copy="A county built on saltwater, secrets and the promise that tomorrow can be different." />
      </div>
      <div className="district-track" ref={track}>
        {districts.map((district, index) => {
          const Icon = district.icon
          return (
            <article className={`district-card district-${district.tone}`} key={district.name}>
              <div className="district-visual" aria-hidden="true"><div className="district-sun" /><div className="district-skyline" /><div className="district-road" /></div>
              <div className="district-overlay" />
              <div className="district-number">0{index + 1}</div>
              <div className="district-copy">
                <div className="district-meta"><Icon size={18} /><span>{district.tag}</span><span>{district.coordinates}</span></div>
                <h3>{district.name}</h3>
                <p>{district.copy}</p>
                <button>OPEN DISTRICT FILE <span>↗</span></button>
              </div>
            </article>
          )
        })}
      </div>
      <div className="swipe-hint">SWIPE TO EXPLORE <span>→</span></div>
    </section>
  )
}
