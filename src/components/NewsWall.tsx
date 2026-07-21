import { Maximize2 } from 'lucide-react'
import { newsItems } from '../data/content'
import { media } from '../config/media'
import { SectionHeader } from './SectionHeader'

export function NewsWall() {
  return <section id="news" className="news-section news-v2 section-pad"><SectionHeader index="03" label="VICE LIVE" title={<>The city is <em>always recording.</em></>} copy="News feeds, bodycams and posts from a place where everyone is both witness and suspect."/><div className="news-ticker"><span>BREAKING</span><div>OCEAN DRIVE CLOSED EASTBOUND · HEAT ADVISORY UNTIL 8 PM · PORT AUTHORITY DENIES SECURITY BREACH · CALLER 6, YOU'RE LIVE</div></div><div className="news-grid">{newsItems.map((item, index) => { const Icon = item.icon; const image = media.images.districts[item.tone]; return <article className={`news-card ${item.className}`} key={item.title} tabIndex={0}><picture className="news-scene"><source media="(max-width: 700px)" srcSet={image.small}/><img src={image.src} alt="" loading="lazy"/></picture><div className="card-scanlines"/><div className="news-card-top"><span className={item.type === 'LIVE' ? 'is-live' : ''}>{item.type}</span><Maximize2 size={15}/></div><div className="news-card-copy"><Icon/><h3>{item.title}</h3><p>{item.meta}</p></div><time>00:{18 + index * 7}:4{index}</time></article> })}</div></section>
}
