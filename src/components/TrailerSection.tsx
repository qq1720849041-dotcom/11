import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { media } from '../config/media'
import { Modal } from './Modal'

type Props = { open: boolean; onOpen: () => void; onClose: () => void }
const formatTime = (value: number) => `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(Math.floor(value % 60)).padStart(2, '0')}`

export function TrailerSection({ open, onOpen, onClose }: Props) {
  const video = useRef<HTMLVideoElement>(null)
  const hideTimer = useRef<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(.7)
  const [controlsVisible, setControlsVisible] = useState(true)
  const [controlsLocked, setControlsLocked] = useState(false)

  const clearHideTimer = useCallback(() => {
    if (hideTimer.current === null) return
    window.clearTimeout(hideTimer.current)
    hideTimer.current = null
  }, [])

  const scheduleHideControls = useCallback(() => {
    clearHideTimer()
    if (!open || !playing || controlsLocked) {
      setControlsVisible(true)
      return
    }
    hideTimer.current = window.setTimeout(() => setControlsVisible(false), 1800)
  }, [clearHideTimer, controlsLocked, open, playing])

  const revealControls = useCallback(() => {
    setControlsVisible(true)
    scheduleHideControls()
  }, [scheduleHideControls])

  const lockControls = () => {
    clearHideTimer()
    setControlsLocked(true)
    setControlsVisible(true)
  }

  const unlockControls = () => {
    setControlsLocked(false)
    setControlsVisible(true)
  }

  useEffect(() => {
    const node = video.current
    if (!node) return
    node.volume = volume
  }, [volume])

  useEffect(() => {
    clearHideTimer()
    setControlsVisible(true)
    setControlsLocked(false)
    const node = video.current
    if (!node) return
    if (!open) {
      node.pause()
      setPlaying(false)
      return
    }
    node.currentTime = 0
    setTime(0)
    void node.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  }, [clearHideTimer, open])

  useEffect(() => {
    scheduleHideControls()
    return clearHideTimer
  }, [clearHideTimer, scheduleHideControls])

  useEffect(() => {
    const pause = () => {
      if (!document.hidden) return
      video.current?.pause()
      setPlaying(false)
      setControlsVisible(true)
      clearHideTimer()
    }
    document.addEventListener('visibilitychange', pause)
    return () => document.removeEventListener('visibilitychange', pause)
  }, [clearHideTimer])

  useEffect(() => {
    const node = video.current
    const showAfterFullscreenChange = () => revealControls()
    document.addEventListener('fullscreenchange', showAfterFullscreenChange)
    node?.addEventListener('webkitbeginfullscreen', showAfterFullscreenChange)
    node?.addEventListener('webkitendfullscreen', showAfterFullscreenChange)
    return () => {
      document.removeEventListener('fullscreenchange', showAfterFullscreenChange)
      node?.removeEventListener('webkitbeginfullscreen', showAfterFullscreenChange)
      node?.removeEventListener('webkitendfullscreen', showAfterFullscreenChange)
    }
  }, [open, revealControls])

  useEffect(() => clearHideTimer, [clearHideTimer])

  const toggle = () => {
    const node = video.current
    if (!node) return
    if (node.paused) void node.play().catch(() => setPlaying(false))
    else node.pause()
  }

  const closeTrailer = () => {
    clearHideTimer()
    video.current?.pause()
    setPlaying(false)
    setControlsLocked(false)
    setControlsVisible(true)
    onClose()
  }

  const fullscreen = () => {
    const node = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (!node) return
    revealControls()
    if (node.requestFullscreen) {
      void node.requestFullscreen()
      return
    }
    node.webkitEnterFullscreen?.()
  }

  return <>
    <section id="trailer" className="trailer-section" style={{ backgroundImage: `url(${media.images.heroForeground.src})` }}>
      <div className="trailer-shade"/>
      <div className="trailer-content">
        <span className="eyebrow">CONCEPT REEL<small>概念影像</small></span>
        <h2>One score.<br/><em>No clean exits.</em></h2>
        <button className="trailer-play" onClick={onOpen}><span><Play fill="currentColor"/></span><b className="trailer-play-copy">PLAY THE CONCEPT TRAILER<small>播放预告</small></b></button>
      </div>
      <div className="trailer-caption"><span>VICE COUNTY</span><p>Somewhere between paradise and the getaway.</p></div>
    </section>
    <Modal open={open} onClose={closeTrailer} title="Concept Trailer" eyebrow="VICE COUNTY / MEDIA ARCHIVE · 影像档案" className="trailer-dialog">
      <div
        className={`trailer-frame ${controlsVisible ? 'controls-visible' : 'controls-hidden'}`}
        onMouseMove={revealControls}
        onMouseEnter={revealControls}
        onTouchStart={revealControls}
        onClick={revealControls}
      >
        <video
          ref={video}
          src={media.trailer}
          poster={media.images.heroForeground.src}
          preload="metadata"
          playsInline
          onPlay={() => { setPlaying(true); setControlsVisible(true) }}
          onPause={() => { setPlaying(false); setControlsVisible(true) }}
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onEnded={() => { setPlaying(false); setControlsVisible(true) }}
          onClick={(event) => { event.stopPropagation(); revealControls(); toggle() }}
        />
        <div className="letterbox top"/><div className="letterbox bottom"/>
        <div
          className="player-controls"
          onFocusCapture={(event) => {
            setControlsVisible(true)
            if ((event.target as HTMLElement).matches(':focus-visible')) lockControls()
            else scheduleHideControls()
          }}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) unlockControls() }}
          onClick={(event) => event.stopPropagation()}
        >
          <button onClick={toggle} aria-label={playing ? 'Pause trailer' : 'Play trailer'}>{playing ? <Pause fill="currentColor"/> : <Play fill="currentColor"/>}</button>
          <span className="player-time">{formatTime(time)} / {formatTime(duration)}</span>
          <input className="progress-input" type="range" min="0" max={duration || 1} step="0.01" value={time} onPointerDown={lockControls} onPointerUp={unlockControls} onPointerCancel={unlockControls} onChange={(event) => { if (video.current) video.current.currentTime = Number(event.target.value); setTime(Number(event.target.value)) }} aria-label="Trailer progress"/>
          <button onClick={() => setVolume(volume ? 0 : .7)} aria-label={volume ? 'Mute trailer' : 'Unmute trailer'}>{volume ? <Volume2/> : <VolumeX/>}</button>
          <input className="volume-input" type="range" min="0" max="1" step="0.05" value={volume} onPointerDown={lockControls} onPointerUp={unlockControls} onPointerCancel={unlockControls} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Trailer volume"/>
          <button onClick={fullscreen} aria-label="Fullscreen trailer"><Maximize/></button>
        </div>
      </div>
    </Modal>
  </>
}
