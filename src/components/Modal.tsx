import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { type ReactNode, useEffect, useId, useRef } from 'react'

type Props = { open: boolean; onClose: () => void; title: string; eyebrow?: string; className?: string; children: ReactNode }

export function Modal({ open, onClose, title, eyebrow, className = '', children }: Props) {
  const titleId = useId(); const panel = useRef<HTMLDivElement>(null); const returnFocus = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!open) return
    returnFocus.current = document.activeElement as HTMLElement
    const oldOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden'
    const focusables = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, video, [tabindex]:not([tabindex="-1"])') ?? [])
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return }
      if (event.key !== 'Tab') return
      const items = focusables(); if (!items.length) return
      const first = items[0]; const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey); requestAnimationFrame(() => focusables()[0]?.focus())
    return () => { document.body.style.overflow = oldOverflow; window.removeEventListener('keydown', onKey); returnFocus.current?.focus() }
  }, [open, onClose])
  return <AnimatePresence>{open && <motion.div className={`dialog-backdrop ${className}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <motion.div ref={panel} className="dialog-panel" role="dialog" aria-modal="true" aria-labelledby={titleId} initial={{ y: 44, scale: .96, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ duration: .36, ease: [0.22, 1, 0.36, 1] }}>
      <div className="dialog-heading">{eyebrow && <span>{eyebrow}</span>}<h2 id={titleId}>{title}</h2></div>
      <button className="dialog-close" onClick={onClose} aria-label={`Close ${title}`}><X /> CLOSE</button>{children}
    </motion.div>
  </motion.div>}</AnimatePresence>
}
