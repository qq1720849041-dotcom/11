import { useEffect, useRef, useState } from 'react'
import { worldStats } from '../data/content'

function Counter({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    const start = performance.now()
    const duration = 1350
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target])
  return <>{value.toLocaleString()}{suffix}</>
}

export function WorldStats() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(false)
  useEffect(() => {
    const node = root.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setActive(true); observer.disconnect() } }, { threshold: .25 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return (
    <section className="stats-section" ref={root}>
      <div className="stats-map"><div className="map-coast" /><div className="map-route route-a" /><div className="map-route route-b" /><i className="map-dot dot-a" /><i className="map-dot dot-b" /><i className="map-dot dot-c" /></div>
      <div className="stats-title"><span className="eyebrow">VICE COUNTY BY THE NUMBERS / 城市数据</span><h2>A world that<br /><em>doesn't wait.</em></h2></div>
      <div className="stats-grid">
        {worldStats.map((stat) => <div className="stat" key={stat.label}><strong><Counter target={stat.value} suffix={stat.suffix} active={active} /></strong><span>{stat.label}</span><p>{stat.note}</p></div>)}
      </div>
    </section>
  )
}
