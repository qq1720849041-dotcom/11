import { Heart, Maximize2, MessageCircle, Share2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { media } from '../config/media'
import { newsItems } from '../data/content'
import { Modal } from './Modal'
import { SectionHeader } from './SectionHeader'

function SocialNewsMedia({ alt, desktopActive, suspended }: { alt: string; desktopActive: boolean; suspended: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const mobile = useRef(false)
  const visible = useRef(false)
  const hovered = useRef(false)
  const reduced = useRef(false)
  const [preload, setPreload] = useState<'none' | 'metadata'>('none')
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const node = video.current
    if (!node) return
    const mobileQuery = matchMedia('(max-width: 700px), (hover: none)')
    const motionQuery = matchMedia('(prefers-reduced-motion: reduce)')
    const syncQueries = () => {
      mobile.current = mobileQuery.matches
      reduced.current = motionQuery.matches
      if (reduced.current) node.pause()
    }
    const playWhenAllowed = () => {
      if (document.hidden || reduced.current || failed || suspended) return
      if ((mobile.current && visible.current) || (!mobile.current && hovered.current)) void node.play().catch(() => undefined)
    }
    syncQueries()
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setPreload('metadata')
      visible.current = entry.intersectionRatio >= .6
      if (mobile.current && visible.current) playWhenAllowed()
      else if (!visible.current) node.pause()
    }, { threshold: [.01, .6, .8] })
    const onVisibility = () => { if (document.hidden) node.pause(); else playWhenAllowed() }
    observer.observe(node)
    mobileQuery.addEventListener('change', syncQueries)
    motionQuery.addEventListener('change', syncQueries)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      observer.disconnect()
      mobileQuery.removeEventListener('change', syncQueries)
      motionQuery.removeEventListener('change', syncQueries)
      document.removeEventListener('visibilitychange', onVisibility)
      node.pause()
    }
  }, [failed, suspended])

  useEffect(() => {
    hovered.current = desktopActive
    const node = video.current
    if (!node || mobile.current) return
    if (desktopActive && !reduced.current && !document.hidden && !failed && !suspended) void node.play().catch(() => undefined)
    else node.pause()
  }, [desktopActive, failed, suspended])

  if (failed) return <picture className="news-scene"><source media="(max-width: 700px)" srcSet={media.images.news.social.small}/><img src={media.images.news.social.src} alt={alt} loading="lazy"/></picture>

  return <div className="news-scene social-video-shell">
    <video ref={video} src={media.videos.news.social} poster={media.images.news.social.src} muted loop playsInline preload={preload} aria-label={alt} onError={() => setFailed(true)}/>
  </div>
}

export function NewsWall() {
  const [active, setActive] = useState<(typeof newsItems)[number] | null>(null)
  const [socialHovered, setSocialHovered] = useState(false)
  const image = active ? media.images.news[active.media] : null
  return <section id="news" className="news-section news-v2 section-pad">
    <SectionHeader index="03" label="VICE LIVE" title={<>The city is <em>always recording.</em></>} copy={<>News feeds, bodycams and posts from a place where everyone is both witness and suspect.<small>每个人既是目击者，也可能成为嫌疑人。</small></>}/>
    <div className="news-ticker"><span>BREAKING</span><div>OCEAN DRIVE CLOSED EASTBOUND · HEAT ADVISORY UNTIL 8 PM · PORT AUTHORITY DENIES SECURITY BREACH · CALLER 6, YOU&apos;RE LIVE</div></div>
    <div className="news-grid">{newsItems.map((item, index) => {
      const Icon = item.icon
      const shot = media.images.news[item.media]
      return <button type="button" className={`news-card ${item.className}`} key={item.title} onClick={() => { setSocialHovered(false); setActive(item) }} onMouseEnter={() => { if (item.type === 'SOCIAL') setSocialHovered(true) }} onMouseLeave={() => { if (item.type === 'SOCIAL') setSocialHovered(false) }} onFocus={() => { if (item.type === 'SOCIAL') setSocialHovered(true) }} onBlur={() => { if (item.type === 'SOCIAL') setSocialHovered(false) }} aria-label={`Open case file: ${item.title}`}>
        {item.type === 'SOCIAL' ? <SocialNewsMedia alt={shot.alt} desktopActive={socialHovered} suspended={Boolean(active)}/> : <picture className="news-scene"><source media="(max-width: 700px)" srcSet={shot.small}/><img src={shot.src} alt={shot.alt} loading="lazy"/></picture>}
        <div className="card-scanlines"/>
        {item.type === 'SOCIAL' && <><div className="social-account"><b>@LILPELICAN</b><span>LIVE</span><small>18.2K WATCHING</small></div><div className="social-ui"><span><Heart/><b>4.8K</b></span><span><MessageCircle/><b>612</b></span><span><Share2/><b>SHARE</b></span></div></>}
        {item.type === 'BOLO' && <div className="vehicle-target"><span>SUBJECT</span></div>}
        {item.type === 'CCTV' && <div className="cctv-id">CAM 04 · MOTION DETECTED</div>}
        {item.type === 'RADIO' && <div className="radio-wave"/>}
        <div className="news-card-top"><span className={item.type === 'LIVE' ? 'is-live' : ''}>{item.type}</span><Maximize2 size={15}/></div>
        <div className="news-card-copy"><Icon/><h3>{item.title}</h3><p>{item.meta}</p></div><time>00:{18 + index * 7}:4{index}</time>
      </button>
    })}</div>
    <Modal open={Boolean(active)} onClose={() => setActive(null)} title={active?.title ?? 'Case file'} eyebrow={active ? `${active.type} · ${active.caseId}` : undefined} className="news-dialog">
      {active && image && <div className="news-file"><picture><source media="(max-width: 700px)" srcSet={image.small}/><img src={image.src} alt={image.alt}/></picture><div className="news-file-copy"><dl><div><dt>CASE ID</dt><dd>{active.caseId}</dd></div><div><dt>LOCATION</dt><dd>{active.location}</dd></div><div><dt>STATUS</dt><dd>{active.status}</dd></div></dl><p>{active.detail}</p><span>VICE COUNTY PUBLIC INFORMATION FEED · EVIDENCE MAY BE INCOMPLETE</span></div></div>}
    </Modal>
  </section>
}
