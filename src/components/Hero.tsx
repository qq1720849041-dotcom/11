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
    const node = root.current; if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.hero-depth').forEach((layer) => gsap.to(layer, { yPercent: Number(layer.dataset.scroll ?? 8), scale: 1 + Number(layer.dataset.scroll ?? 8) / 180, ease: 'none', scrollTrigger: { trigger: node, start: 'top top', end: 'bottom top', scrub: 1.1 } }))
      gsap.to('.hero-content', { yPercent: 28, scale: .9, opacity: .12, ease: 'none', scrollTrigger: { trigger: node, start: '12% top', end: 'bottom top', scrub: 1 } })
    }, node); return () => ctx.revert()
  }, [])
  const move = (event: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect(); const x = event.clientX / rect.width - .5; const y = event.clientY / rect.height - .5
    event.currentTarget.querySelectorAll<HTMLElement>('.hero-depth').forEach((layer) => { const depth = Number(layer.dataset.depth ?? 1); gsap.to(layer, { x: x * depth * 8, y: y * depth * 4, duration: 1.2, overwrite: 'auto' }) })
  }
  return <section className="hero-section hero-v2" id="top" ref={root} onMouseMove={move}>
    <div className="hero-depth hero-layer hero-layer-sky" data-depth="1" data-scroll="4" style={{ backgroundImage: `url(${media.images.hero})` }}/>
    <div className="hero-depth hero-layer hero-layer-city" data-depth="2" data-scroll="7"/>
    <div className="hero-depth hero-layer hero-layer-street" data-depth="3" data-scroll="11"/>
    <div className="hero-depth hero-layer hero-layer-story" data-depth="4" data-scroll="15"><picture><source media="(max-width: 700px)" srcSet={media.images.heroForeground.small}/><img src={media.images.heroForeground.src} alt={media.images.heroForeground.alt}/></picture><span className="hero-story-caption"><b>18:17</b> TWO PEOPLE. ONE EXIT. NO CLEAN WAY HOME.</span></div>
    <div className="hero-depth hero-layer hero-layer-atmosphere" data-depth="5" data-scroll="19"/><div className="hero-police"><i/><i/></div><div className="hero-vignette"/>
    <div className="hero-content"><span className="hero-location">VICE COUNTY · LEONIDA <b>26° / 18:17</b></span><div className="hero-title-wrap"><BrandMark/></div><p className="hero-tagline">Everyone has something to lose.<small>每个人都有不能失去的东西。</small></p><div className="hero-cta-row"><button className="cta cta-primary" onClick={() => { onTrailer(); onInteract() }}><Play size={17} fill="currentColor"/><span>WATCH CONCEPT TRAILER<small>观看预告</small></span></button><button className="cta cta-ghost" onClick={() => { document.getElementById('city')?.scrollIntoView({ behavior: 'smooth' }); onInteract() }}><Route size={17}/><span>EXPLORE VICE CITY<small>探索城市</small></span></button></div></div>
    <div className="hero-bottom"><span>SCROLL TO CROSS THE COUNTY LINE</span><ChevronDown/><span>AN ORIGINAL FAN CONCEPT<small>原创粉丝概念</small></span></div>
  </section>
}
