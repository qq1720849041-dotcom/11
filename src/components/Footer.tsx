import { ArrowUp, Camera, Clapperboard, Radio } from 'lucide-react'
import { BrandMark } from './BrandMark'

export function Footer({ onInteract }: { onInteract: () => void }) {
  const top = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); onInteract() }
  return (
    <footer className="footer">
      <div className="footer-sun" /><div className="footer-skyline"><i /><i /><i /><i /><i /><i /><i /></div><div className="footer-palms"><i /><i /></div>
      <div className="footer-inner">
        <div className="footer-brand"><BrandMark /><p>A cinematic, unofficial fan-made experience created as an original design and development study.</p></div>
        <div className="footer-links"><div><span>PROJECT</span><a href="#top">Concept Project</a><a href="#characters">Characters</a><a href="#vehicles">The Garage</a></div><div><span>INFORMATION</span><a href="#news">Credits</a><a href="#top">Privacy</a><a href="#trailer">Media</a></div></div>
        <div className="footer-social"><span>STAY TUNED</span><div><a href="#news" aria-label="Social feed"><Camera /></a><a href="#trailer" aria-label="Video channel"><Clapperboard /></a><a href="#news" aria-label="Radio"><Radio /></a></div></div>
      </div>
      <div className="footer-bottom"><p>This is an unofficial fan-made concept project and is not affiliated with Rockstar Games or Take-Two Interactive.</p><button onClick={top}>BACK TO TOP <ArrowUp /></button></div>
    </footer>
  )
}
