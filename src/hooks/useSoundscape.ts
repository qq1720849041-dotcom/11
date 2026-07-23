import { useCallback, useEffect, useRef, useState } from 'react'
import { media } from '../config/media'

const TARGET_VOLUME = .34

export function useSoundscape({ trailerActive = false }: { trailerActive?: boolean } = {}) {
  const [enabled, setEnabled] = useState(false)
  const enabledRef = useRef(false)
  const audio = useRef<HTMLAudioElement | null>(null)
  const clickContext = useRef<AudioContext | null>(null)
  const frame = useRef<number | null>(null)
  const trailerRef = useRef(trailerActive)

  const cancelFade = () => { if (frame.current !== null) cancelAnimationFrame(frame.current); frame.current = null }
  const fadeTo = useCallback((target: number, duration: number, onDone?: () => void) => {
    const node = audio.current; if (!node) return
    cancelFade(); const from = node.volume; const started = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / duration)
      node.volume = from + (target - from) * (1 - Math.cos(progress * Math.PI)) / 2
      if (progress < 1) frame.current = requestAnimationFrame(tick)
      else { frame.current = null; onDone?.() }
    }
    frame.current = requestAnimationFrame(tick)
  }, [])

  const stop = useCallback(() => {
    enabledRef.current = false; setEnabled(false)
    fadeTo(0, 420, () => { const node = audio.current; if (!node) return; node.pause(); node.currentTime = 0; audio.current = null })
    void clickContext.current?.close().catch(() => undefined); clickContext.current = null
  }, [fadeTo])

  const start = useCallback(() => {
    if (audio.current) return
    const node = new Audio(media.ambience); node.loop = true; node.preload = 'auto'; node.volume = 0
    audio.current = node
    void node.play().then(() => {
      enabledRef.current = true; setEnabled(true)
      if (trailerRef.current) { node.volume = 0; node.pause() }
      else fadeTo(TARGET_VOLUME, 1400)
    }).catch(() => { audio.current = null; enabledRef.current = false; setEnabled(false) })
  }, [fadeTo])

  const toggle = useCallback(() => (enabled ? stop() : start()), [enabled, start, stop])

  const click = useCallback(() => {
    if (!enabledRef.current) return
    const context = clickContext.current ?? new AudioContext(); clickContext.current = context
    const oscillator = context.createOscillator(); const gain = context.createGain()
    oscillator.type = 'triangle'; oscillator.frequency.setValueAtTime(260, context.currentTime); oscillator.frequency.exponentialRampToValueAtTime(130, context.currentTime + .065)
    gain.gain.setValueAtTime(.018, context.currentTime); gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .08)
    oscillator.connect(gain).connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + .085)
  }, [])

  useEffect(() => {
    trailerRef.current = trailerActive
    const node = audio.current
    if (!node || !enabledRef.current) return
    if (trailerActive) {
      fadeTo(0, 420, () => { if (trailerRef.current) node.pause() })
      return
    }
    if (!document.hidden) {
      node.volume = 0
      void node.play().then(() => fadeTo(TARGET_VOLUME, 500)).catch(() => undefined)
    }
  }, [fadeTo, trailerActive])

  useEffect(() => {
    const onVisibility = () => {
      const node = audio.current; if (!node || !enabledRef.current) return
      if (document.hidden) node.pause()
      else if (!trailerRef.current) { node.volume = 0; void node.play().then(() => fadeTo(TARGET_VOLUME, 500)).catch(() => undefined) }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => { document.removeEventListener('visibilitychange', onVisibility); cancelFade(); audio.current?.pause(); void clickContext.current?.close().catch(() => undefined) }
  }, [fadeTo])
  return { enabled, toggle, click }
}
