import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { districts, type District } from '../data/content'
import { media } from '../config/media'
import { Modal } from './Modal'
import { SectionHeader } from './SectionHeader'
gsap.registerPlugin(ScrollTrigger)

export function CityExplorer() {
  const root = useRef<HTMLElement>(null); const track = useRef<HTMLDivElement>(null); const [active, setActive] = useState<District | null>(null)
  useEffect(() => {
    const section = root.current; const rail = track.current
    if (!section || !rail || window.matchMedia('(max-width: 800px), (prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => { gsap.to(rail, { x: () => -(rail.scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${rail.scrollWidth - innerWidth}`, pin: true, scrub: 1, invalidateOnRefresh: true } }) }, section)
    return () => ctx.revert()
  }, [])
  return <section id="city" className="city-section city-v2" ref={root}>
    <div className="city-sticky-head"><SectionHeader index="01" label="THE WORLD" title={<>Six ways to <em>lose yourself.</em></>} copy={<>A county built on saltwater, secrets and the promise that tomorrow can be different.<small>一座由海风、秘密与欲望构成的城市。</small></>}/></div>
    <div className="district-track" ref={track}>{districts.map((district, index) => { const Icon = district.icon; const image = media.images.districts[district.tone]; return <article className={`district-card district-${district.tone}`} key={district.name}><picture className="district-visual"><source media="(max-width: 700px)" srcSet={image.small}/><img src={image.src} alt={image.alt} loading={index < 2 ? 'eager' : 'lazy'}/></picture><div className="district-overlay"/><div className="district-number">0{index + 1}</div><div className="district-copy"><div className="district-meta"><Icon size={18}/><span>{district.tag}</span><span>{district.coordinates}</span></div><h3>{district.name}</h3><p>{district.copy}</p><button onClick={() => setActive(district)}><span>OPEN DISTRICT FILE<small>查看地区档案</small></span><b>↗</b></button></div></article> })}</div>
    <div className="swipe-hint">SWIPE TO EXPLORE / 滑动探索 <span>↗</span></div>
    <Modal open={Boolean(active)} onClose={() => setActive(null)} title={active?.name ?? ''} eyebrow={`DISTRICT FILE · 地区档案 · ${active?.coordinates ?? ''}`} className="district-dialog">{active && <div className="district-file"><picture><source media="(max-width: 700px)" srcSet={media.images.districts[active.tone].small}/><img src={media.images.districts[active.tone].src} alt={media.images.districts[active.tone].alt}/></picture><div className="district-file-copy"><p>{active.detail}</p><dl><div><dt>RISK LEVEL · 风险等级</dt><dd>{active.risk}</dd></div><div><dt>CURRENT STATUS · 当前状态</dt><dd>{active.status}</dd></div><div><dt>POPULATION · 人口</dt><dd>{active.population}</dd></div></dl></div></div>}</Modal>
  </section>
}
