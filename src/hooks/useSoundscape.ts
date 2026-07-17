import { useCallback, useEffect, useRef, useState } from 'react'

type AudioNodes = {
  context: AudioContext
  master: GainNode
  oscillators: OscillatorNode[]
  noise: AudioBufferSourceNode
}

export function useSoundscape() {
  const [enabled, setEnabled] = useState(false)
  const nodes = useRef<AudioNodes | null>(null)

  const stop = useCallback(() => {
    const active = nodes.current
    if (!active) return
    active.master.gain.cancelScheduledValues(active.context.currentTime)
    active.master.gain.linearRampToValueAtTime(0, active.context.currentTime + 0.35)
    window.setTimeout(() => active.context.close().catch(() => undefined), 450)
    nodes.current = null
    setEnabled(false)
  }, [])

  const start = useCallback(() => {
    if (nodes.current) return
    const AudioContextClass = window.AudioContext
    const context = new AudioContextClass()
    const master = context.createGain()
    master.gain.setValueAtTime(0, context.currentTime)
    master.gain.linearRampToValueAtTime(0.055, context.currentTime + 1.2)
    master.connect(context.destination)

    const lowPass = context.createBiquadFilter()
    lowPass.type = 'lowpass'
    lowPass.frequency.value = 620
    lowPass.connect(master)

    const oscillators = [54, 83].map((frequency, index) => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = index ? 'sine' : 'triangle'
      oscillator.frequency.value = frequency
      gain.gain.value = index ? 0.075 : 0.035
      oscillator.connect(gain).connect(lowPass)
      oscillator.start()
      return oscillator
    })

    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate)
    const channel = buffer.getChannelData(0)
    for (let i = 0; i < channel.length; i += 1) channel[i] = Math.random() * 2 - 1
    const noise = context.createBufferSource()
    const noiseGain = context.createGain()
    noise.buffer = buffer
    noise.loop = true
    noiseGain.gain.value = 0.028
    noise.connect(noiseGain).connect(lowPass)
    noise.start()
    nodes.current = { context, master, oscillators, noise }
    setEnabled(true)
  }, [])

  const toggle = useCallback(() => (enabled ? stop() : start()), [enabled, start, stop])

  const click = useCallback(() => {
    const active = nodes.current
    if (!active) return
    const oscillator = active.context.createOscillator()
    const gain = active.context.createGain()
    oscillator.frequency.setValueAtTime(220, active.context.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(110, active.context.currentTime + 0.08)
    gain.gain.setValueAtTime(0.045, active.context.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, active.context.currentTime + 0.1)
    oscillator.connect(gain).connect(active.master)
    oscillator.start()
    oscillator.stop(active.context.currentTime + 0.11)
  }, [])

  useEffect(() => stop, [stop])
  return { enabled, toggle, click }
}
