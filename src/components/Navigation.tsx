import { Menu, Volume2, VolumeX, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { BrandMark } from './BrandMark'

gsap.registerPlugin(ScrollToPlugin)

type Props = { soundEnabled: boolean; onSoundToggle: () => void; onInteract: () => void }

const links = [
  ['CITY · 城市', 'city'], ['CHARACTERS · 角色', 'characters'], ['LIVE FEED · 快讯', 'news'], ['GARAGE · 车库', 'vehicles'], ['TRAILER · 预告', 'trailer'],
]

export function Navigation({ soundEnabled, onSoundToggle, onInteract }: Props) {
  const [open, setOpen] = useState(false)
  const visit = (id: string) => {
    const target = document.getElementById(id)
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 68
      gsap.to(window, { scrollTo: { y: top }, duration: 1.35, ease: 'power3.inOut', overwrite: 'auto' })
    }
    setOpen(false)
    onInteract()
  }

  return (
    <>
      <header className="nav-shell">
        <button className="nav-brand" onClick={() => visit('top')} aria-label="Back to top"><BrandMark compact /></button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, id]) => <button key={id} onClick={() => visit(id)}>{label}</button>)}
        </nav>
        <div className="nav-actions">
          <button className="sound-toggle" onClick={onSoundToggle} aria-label={soundEnabled ? 'Mute ambience' : 'Enable ambience'}>
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            <span>{soundEnabled ? 'SOUND ON · 声音开' : 'SOUND OFF · 声音关'}</span>
          </button>
          <button className="menu-toggle" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .55, ease: [0.76, 0, 0.24, 1] }}>
            <button className="menu-close" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
            <span className="eyebrow">VICE COUNTY / 城市目录</span>
            {links.map(([label, id], index) => <button className="mobile-link" key={id} onClick={() => visit(id)}><span>0{index + 1}</span>{label}</button>)}
            <p>PARADISE HAS A PRICE. / 天堂从来都有代价。</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
