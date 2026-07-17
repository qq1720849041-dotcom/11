import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { media } from '../config/media'
import { BrandMark } from './BrandMark'

type Props = { onComplete: () => void }

export function OpeningSequence({ onComplete }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState('SYNCING COUNTY FEED')

  const finish = useCallback(() => {
    sessionStorage.setItem('vice-intro-played', 'true')
    gsap.to(root.current, { opacity: 0, duration: .65, onComplete })
  }, [onComplete])

  useEffect(() => {
    const node = root.current
    if (!node) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      onComplete()
      return
    }
    const mobile = window.matchMedia('(max-width: 700px)').matches
    const speed = mobile ? .65 : 1
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish })
      tl.fromTo('.intro-scan', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .55 * speed })
        .to('.intro-scan', { y: '38vh', duration: .65 * speed, ease: 'power2.inOut' })
        .call(() => setStatus('SIGNAL ACQUIRED'))
        .to('.intro-cut', { opacity: 1, duration: .08, stagger: .18 * speed })
        .to('.intro-cut', { opacity: 0, duration: .06, stagger: .15 * speed }, '<.16')
        .fromTo('.intro-sunset', { opacity: 0, scale: 1.16 }, { opacity: 1, scale: 1.04, duration: 1.45 * speed, ease: 'power2.out' })
        .call(() => setStatus('VICE COUNTY · 06:17 PM'))
        .fromTo('.intro-brand', { opacity: 0, scale: .82, filter: 'blur(18px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.2 * speed, ease: 'expo.out' }, '-=.7')
        .fromTo('.intro-flare', { opacity: 0, scale: .4 }, { opacity: .85, scale: 1.8, duration: 1.1 * speed }, '<')
        .to('.intro-sunset', { scale: 1.18, duration: 1.5 * speed, ease: 'power2.inOut' })
        .to('.intro-brand', { scale: 1.16, opacity: 0, duration: .65 * speed }, '-=.75')
    }, node)
    return () => ctx.revert()
  }, [finish, onComplete])

  return (
    <div className="intro" ref={root}>
      <div className="intro-grain" />
      <div className="intro-scan" />
      <div className="intro-status"><i />{status}</div>
      <div className="intro-cuts" aria-hidden="true">
        <div className="intro-cut cut-beach"><span>BEACH CAM 09</span></div>
        <div className="intro-cut cut-chase"><span>BODYCAM / 02:18</span></div>
        <div className="intro-cut cut-cash"><span>EVIDENCE 611</span></div>
        <div className="intro-cut cut-news"><span>VNN · BREAKING</span></div>
      </div>
      <div className="intro-sunset" style={{ backgroundImage: `url(${media.images.hero})` }} />
      <div className="intro-flare" />
      <div className="intro-brand"><BrandMark /></div>
      <button className="skip-intro" onClick={finish}>SKIP INTRO <span>↗</span></button>
    </div>
  )
}
