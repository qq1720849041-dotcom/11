import { Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { newsItems } from '../data/content'
import { media } from '../config/media'
import { Modal } from './Modal'
import { SectionHeader } from './SectionHeader'

export function NewsWall() {
  const [active, setActive] = useState<(typeof newsItems)[number] | null>(null)
  const image = active ? media.images.news[active.media] : null
  return <section id="news" className="news-section news-v2 section-pad">
    <SectionHeader index="03" label="VICE LIVE" title={<>The city is <em>always recording.</em></>} copy="News feeds, bodycams and posts from a place where everyone is both witness and suspect."/>
    <div className="news-ticker"><span>BREAKING</span><div>OCEAN DRIVE CLOSED EASTBOUND · HEAT ADVISORY UNTIL 8 PM · PORT AUTHORITY DENIES SECURITY BREACH · CALLER 6, YOU'RE LIVE</div></div>
    <div className="news-grid">{newsItems.map((item, index) => {
      const Icon = item.icon; const shot = media.images.news[item.media]
      return <button type="button" className={`news-card ${item.className}`} key={item.title} onClick={() => setActive(item)} aria-label={`Open case file: ${item.title}`}>
        <picture className="news-scene"><source media="(max-width: 700px)" srcSet={shot.small}/><img src={shot.src} alt={shot.alt} loading="lazy"/></picture>
        <div className="card-scanlines"/>{item.type === 'SOCIAL' && <div className="social-ui"><i/><i/><i/></div>}{item.type === 'BOLO' && <div className="vehicle-target"><span>SUBJECT</span></div>}{item.type === 'CCTV' && <div className="cctv-id">CAM 04 · MOTION DETECTED</div>}{item.type === 'RADIO' && <div className="radio-wave"/>}
        <div className="news-card-top"><span className={item.type === 'LIVE' ? 'is-live' : ''}>{item.type}</span><Maximize2 size={15}/></div>
        <div className="news-card-copy"><Icon/><h3>{item.title}</h3><p>{item.meta}</p></div><time>00:{18 + index * 7}:4{index}</time>
      </button>
    })}</div>
    <Modal open={Boolean(active)} onClose={() => setActive(null)} title={active?.title ?? 'Case file'} eyebrow={active ? `${active.type} · ${active.caseId}` : undefined} className="news-dialog">
      {active && image && <div className="news-file"><picture><source media="(max-width: 700px)" srcSet={image.small}/><img src={image.src} alt={image.alt}/></picture><div className="news-file-copy"><dl><div><dt>CASE ID</dt><dd>{active.caseId}</dd></div><div><dt>LOCATION</dt><dd>{active.location}</dd></div><div><dt>STATUS</dt><dd>{active.status}</dd></div></dl><p>{active.detail}</p><span>VICE COUNTY PUBLIC INFORMATION FEED · EVIDENCE MAY BE INCOMPLETE</span></div></div>}
    </Modal>
  </section>
}
