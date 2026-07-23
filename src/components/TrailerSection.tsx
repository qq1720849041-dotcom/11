import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { media } from '../config/media'
import { Modal } from './Modal'

type Props = { open: boolean; onOpen: () => void; onClose: () => void }
const formatTime = (value: number) => `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(Math.floor(value % 60)).padStart(2, '0')}`

export function TrailerSection({ open, onOpen, onClose }: Props) {
  const video = useRef<HTMLVideoElement>(null); const [playing, setPlaying] = useState(false); const [time, setTime] = useState(0); const [duration, setDuration] = useState(0); const [volume, setVolume] = useState(.7)
  useEffect(() => { const node = video.current; if (!node) return; node.volume = volume }, [volume])
  useEffect(() => { const node = video.current; if (!node) return; if (!open) { node.pause(); setPlaying(false); return }; node.currentTime = 0; setTime(0); void node.play().then(() => setPlaying(true)).catch(() => setPlaying(false)) }, [open])
  useEffect(() => { const pause = () => { if (document.hidden) { video.current?.pause(); setPlaying(false) } }; document.addEventListener('visibilitychange', pause); return () => document.removeEventListener('visibilitychange', pause) }, [])
  const toggle = () => { const node = video.current; if (!node) return; if (node.paused) void node.play().catch(() => setPlaying(false)); else node.pause() }
  const closeTrailer = () => { video.current?.pause(); setPlaying(false); onClose() }
  const fullscreen = () => {
    const node = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (!node) return
    if (node.requestFullscreen) { void node.requestFullscreen(); return }
    node.webkitEnterFullscreen?.()
  }
  return <><section id="trailer" className="trailer-section" style={{ backgroundImage: `url(${media.images.heroForeground.src})` }}><div className="trailer-shade"/><div className="trailer-content"><span className="eyebrow">CONCEPT REEL / 概念影像</span><h2>One score.<br/><em>No clean exits.</em></h2><button className="trailer-play" onClick={onOpen}><span><Play fill="currentColor"/></span><b className="trailer-play-copy">PLAY THE CONCEPT TRAILER<small>播放概念预告</small></b></button></div><div className="trailer-caption"><span>VICE COUNTY / 罪恶郡</span><p>Somewhere between paradise and the getaway. / 天堂与逃亡之间。</p></div></section>
    <Modal open={open} onClose={closeTrailer} title="Concept Trailer / 概念预告" eyebrow="VICE COUNTY / MEDIA ARCHIVE / 影像档案" className="trailer-dialog"><div className="trailer-frame"><video ref={video} src={media.trailer} poster={media.images.heroForeground.src} preload="metadata" playsInline onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)} onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)} onEnded={() => setPlaying(false)} onClick={toggle}/><div className="letterbox top"/><div className="letterbox bottom"/><div className="player-controls"><button onClick={toggle} aria-label={playing ? 'Pause trailer' : 'Play trailer'}>{playing ? <Pause fill="currentColor"/> : <Play fill="currentColor"/>}</button><span className="player-time">{formatTime(time)} / {formatTime(duration)}</span><input className="progress-input" type="range" min="0" max={duration || 1} step="0.01" value={time} onChange={(event) => { if (video.current) video.current.currentTime = Number(event.target.value); setTime(Number(event.target.value)) }} aria-label="Trailer progress"/><button onClick={() => setVolume(volume ? 0 : .7)} aria-label={volume ? 'Mute trailer' : 'Unmute trailer'}>{volume ? <Volume2/> : <VolumeX/>}</button><input className="volume-input" type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Trailer volume"/><button onClick={fullscreen} aria-label="Fullscreen trailer"><Maximize/></button></div></div></Modal>
  </>
}
