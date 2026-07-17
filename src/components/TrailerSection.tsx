import { AnimatePresence, motion } from 'framer-motion'
import { Maximize, Pause, Play, Volume2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { media } from '../config/media'

type Props = { open: boolean; onOpen: () => void; onClose: () => void }

export function TrailerSection({ open, onOpen, onClose }: Props) {
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const frame = useRef(0)

  useEffect(() => {
    if (!open) { setPlaying(false); setProgress(0); return }
    setPlaying(true)
  }, [open])
  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    const tick = (now: number) => {
      const delta = now - last
      last = now
      setProgress((value) => value >= 100 ? 0 : value + delta / 720)
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [playing])
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', escape)
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', escape) }
  }, [open, onClose])

  return (
    <>
      <section id="trailer" className="trailer-section" style={{ backgroundImage: `url(${media.images.hero})` }}>
        <div className="trailer-shade" /><div className="trailer-content"><span className="eyebrow">OFFICIAL CONCEPT REEL / 01:12</span><h2>One score.<br /><em>No clean exits.</em></h2><button className="trailer-play" onClick={onOpen}><span><Play fill="currentColor" /></span>PLAY THE CONCEPT TRAILER</button></div>
        <div className="trailer-caption"><span>VICE COUNTY</span><p>Somewhere between paradise and the getaway.</p></div>
      </section>
      <AnimatePresence>
        {open && (
          <motion.div className="trailer-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .45 }} role="dialog" aria-modal="true" aria-label="Concept trailer player">
            <button className="trailer-close" onClick={onClose}><X /> CLOSE</button>
            <motion.div className="trailer-frame" initial={{ scale: .56, clipPath: 'inset(20%)' }} animate={{ scale: 1, clipPath: 'inset(0%)' }} exit={{ scale: .72, opacity: 0 }} transition={{ duration: .75, ease: [0.76, 0, 0.24, 1] }}>
              <div className={`placeholder-reel ${playing ? 'playing' : ''}`} style={{ backgroundImage: `url(${media.images.hero})` }}>
                <div className="reel-shot shot-one" /><div className="reel-shot shot-two" /><div className="reel-shot shot-three" />
                <div className="reel-title"><span>AN ORIGINAL FAN CONCEPT</span><strong>VICE<br />AFTER DARK</strong></div>
                <div className="letterbox top" /><div className="letterbox bottom" />
              </div>
              <div className="player-controls">
                <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause' : 'Play'}>{playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}</button>
                <span className="player-time">00:{String(Math.round(progress * .72)).padStart(2, '0')} / 01:12</span>
                <button aria-label="Volume"><Volume2 /></button><button aria-label="Fullscreen"><Maximize /></button>
              </div>
              <div className="player-progress"><i style={{ width: `${progress}%` }} /></div>
              <div className="media-note">CONCEPT PLACEHOLDER · REPLACE VIA src/config/media.ts</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
