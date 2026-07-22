/* Deterministic original 35-second trailer score. Requires lame.all.js as argv[2]. */
const fs = require('fs'); const path = require('path'); const vm = require('vm')
const sandbox = {}; vm.runInNewContext(fs.readFileSync(process.argv[2], 'utf8'), sandbox)
const { lamejs } = sandbox; const rate = 44100; const seconds = 35; const length = rate * seconds
const left = new Int16Array(length); const right = new Int16Array(length)
let seed = 0x41465452; const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 0xffffffff * 2 - 1 }
let noiseL = 0; let noiseR = 0
const cuts = [4.1, 8.2, 12.3, 16.45, 22, 27]
const notes = [55, 65.41, 49, 58.27]
for (let i = 0; i < length; i += 1) {
  const t = i / rate; noiseL = noiseL * .994 + random() * .006; noiseR = noiseR * .994 + random() * .006
  const chord = notes[Math.min(3, Math.floor(t / 8.4))]
  let value = Math.sin(Math.PI * 2 * chord * t) * .045 + Math.sin(Math.PI * 2 * chord * 1.5 * t) * .022 + Math.sin(Math.PI * 2 * chord * 2.01 * t) * .012
  value *= .7 + .3 * Math.sin(Math.PI * 2 * t / 7)
  let percussion = 0
  if (t > 3.8 && t < 28.5) {
    const phase = (t - 3.8) % 1.05
    percussion += Math.sin(Math.PI * 2 * (72 - phase * 35) * t) * Math.exp(-phase * 12) * .16
  }
  for (const cut of cuts) {
    const d = t - cut
    if (d >= 0 && d < 1.3) percussion += Math.sin(Math.PI * 2 * 38 * d) * Math.exp(-d * 3.6) * .32 + random() * Math.exp(-d * 16) * .11
  }
  const rise = t > 24.5 && t < 27 ? ((t - 24.5) / 2.5) : 0
  const highNoise = random() * rise * .065
  const sirenWindow = t > 5.3 && t < 8.05 ? Math.sin(Math.PI * (t - 5.3) / 2.75) ** 2 : 0
  const siren = Math.sin(Math.PI * 2 * (520 + 120 * Math.sin(Math.PI * 2 * t / 2.1)) * t) * .018 * sirenWindow
  const ending = t > 33.8 ? Math.max(0, (35 - t) / 1.2) : 1
  const sea = (noiseL + noiseR) * .08 * (.6 + .4 * Math.sin(Math.PI * 2 * t / 6))
  const l = (value + percussion + highNoise + siren * .8 + sea) * ending
  const r = (value * .96 + percussion + highNoise * .8 + siren + (noiseR * .1)) * ending
  left[i] = Math.max(-32767, Math.min(32767, l * 32767 * .86)); right[i] = Math.max(-32767, Math.min(32767, r * 32767 * .86))
}
const encoder = new lamejs.Mp3Encoder(2, rate, 128); const chunks = []
for (let i = 0; i < length; i += 1152) { const encoded = encoder.encodeBuffer(left.subarray(i, i + 1152), right.subarray(i, i + 1152)); if (encoded.length) chunks.push(Buffer.from(encoded)) }
const final = encoder.flush(); if (final.length) chunks.push(Buffer.from(final))
const output = path.resolve(__dirname, '..', 'production', 'vice-trailer', 'vice-score.mp3'); fs.writeFileSync(output, Buffer.concat(chunks)); console.log(`${output} ${fs.statSync(output).size} bytes`)
