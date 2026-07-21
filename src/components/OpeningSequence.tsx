import { useCallback, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { media } from '../config/media'
import { BrandMark } from './BrandMark'

type Props = { onComplete: () => void }
const shots = [
  { image: media.images.districts.sunset, label: 'BEACH CAM 09', mode: 'wide' },
  { image: media.images.districts.midnight, label: 'UNIT 31 / PURSUIT', mode: 'bodycam' },
  { image: media.images.districts.neon, label: '@VICE_NIGHTS / LIVE', mode: 'phone' },
  { image: media.images.districts.port, label: 'EVIDENCE 611 / CASH', mode: 'evidence' },
  { image: { src: media.images.mara, small: media.images.mara }, label: 'SUBJECT VC-09-1147', mode: 'portrait' },
  { image: { src: media.images.hero, small: media.images.hero }, label: 'VICE COUNTY / 18:17', mode: 'hero' },
] as const

export function OpeningSequence({ onComplete }: Props) {
  const root = useRef<HTMLDivElement>(null); const finishing = useRef(false)
  const finish = useCallback(() => {
    if (finishing.current) return; finishing.current = true
    sessionStorage.setItem('vice-intro-played', 'true')
    gsap.to(root.current, { opacity: 0, duration: .48, ease: 'power2.inOut', onComplete })
  }, [onComplete])

  useEffect(() => {
    const node = root.current; if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { sessionStorage.setItem('vice-intro-played', 'true'); onComplete(); return }
    const mobile = window.matchMedia('(max-width: 700px)').matches
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish, defaults: { ease: 'power3.out' } })
      tl.fromTo('.intro-scan', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .35 })
      shots.forEach((_, index) => {
        const shot = `.intro-shot-${index}`
        tl.set(shot, { opacity: 1, zIndex: 2 })
          .fromTo(`${shot} img`, { scale: index % 2 ? 1.02 : 1.14, xPercent: index % 2 ? -2 : 1 }, { scale: index === 5 ? 1.03 : 1.07, xPercent: index % 2 ? 1 : -1, duration: mobile ? .58 : index === 5 ? 1.3 : .82, ease: 'power1.inOut' })
          .fromTo(`${shot} .intro-shot-label`, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .12 }, '<')
        if (index < shots.length - 1) tl.to('.intro-flash', { opacity: index === 2 ? .85 : .45, duration: .035, yoyo: true, repeat: 1 }).set(shot, { opacity: 0, zIndex: 0 })
      })
      tl.fromTo('.intro-brand', { opacity: 0, scale: .86, filter: 'blur(14px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: .75 }, '-=.95')
        .to('.intro-shot-5 img', { scale: 1.08, duration: .75, ease: 'power2.inOut' }, '<.05')
        .to('.intro-brand', { opacity: 0, scale: 1.08, duration: .4 }, '+=.2')
    }, node)
    return () => ctx.revert()
  }, [finish, onComplete])

  return <div className="intro intro-v2" ref={root}>
    <div className="intro-shots" aria-hidden="true">{shots.map((shot, index) => <div className={`intro-shot intro-shot-${index} intro-shot--${shot.mode}`} key={shot.label}><picture><source media="(max-width: 700px)" srcSet={shot.image.small}/><img src={shot.image.src} alt="" fetchPriority={index === 0 ? 'high' : 'auto'}/></picture><span className="intro-shot-label">{shot.label}</span><time>00:0{index + 1}:{12 + index * 7}</time></div>)}</div>
    <div className="intro-scan"/><div className="intro-flash"/><div className="intro-grain"/><div className="intro-brand"><BrandMark/></div>
    <button className="skip-intro" onClick={finish}>SKIP INTRO <span>↗</span></button>
  </div>
}
