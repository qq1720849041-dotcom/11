/* One-off deterministic ambience generator. Requires lame.all.js as argv[2]. */
const fs = require('fs')
const path = require('path')
const vm = require('vm')

const encoderSource = process.argv[2]
if (!encoderSource) throw new Error('Pass the path to lame.all.js')
const sandbox = {}
vm.runInNewContext(fs.readFileSync(encoderSource, 'utf8'), sandbox)
const { lamejs } = sandbox

const sampleRate = 44100
const seconds = 48
const length = sampleRate * seconds
const left = new Int16Array(length)
const right = new Int16Array(length)
const rawLeft = new Float32Array(length)
const rawRight = new Float32Array(length)
let seed = 0x56494345
const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 0xffffffff * 2 - 1 }
let brownL = 0; let brownR = 0

for (let i = 0; i < length; i += 1) {
  const t = i / sampleRate
  brownL = brownL * .996 + random() * .004
  brownR = brownR * .996 + random() * .004
  const tide = Math.sin(Math.PI * 2 * t / 8) * .5 + .5
  const wave = (brownL * .7 + brownR * .3) * (.24 + tide * .22)
  const traffic = Math.sin(Math.PI * 2 * 43 * t) * .015 + Math.sin(Math.PI * 2 * 67 * t) * .009
  const city = Math.sin(Math.PI * 2 * .125 * t) * .012
  let siren = 0
  for (const start of [12, 30]) {
    const local = t - start
    if (local > 0 && local < 8) {
      const envelope = Math.sin(Math.PI * local / 8) ** 2
      const frequency = 610 + 170 * Math.sin(Math.PI * 2 * local / 3.2)
      siren += Math.sin(Math.PI * 2 * frequency * t) * .018 * envelope
    }
  }
  const radioGate = ((t > 21 && t < 21.55) || (t > 39 && t < 39.38)) ? 1 : 0
  const radio = random() * .035 * radioGate
  rawLeft[i] = wave + traffic + city + siren * .84 + radio
  rawRight[i] = (brownR * .72 + brownL * .28) * (.23 + tide * .2) + traffic * .8 - city + siren + radio * .7
}

const fade = sampleRate * 2
for (let i = 0; i < fade; i += 1) {
  const mix = i / fade
  const tail = length - fade + i
  rawLeft[tail] = rawLeft[tail] * (1 - mix) + rawLeft[i] * mix
  rawRight[tail] = rawRight[tail] * (1 - mix) + rawRight[i] * mix
}
for (let i = 0; i < length; i += 1) {
  left[i] = Math.max(-32767, Math.min(32767, rawLeft[i] * 32767 * 2.15))
  right[i] = Math.max(-32767, Math.min(32767, rawRight[i] * 32767 * 2.15))
}

const encoder = new lamejs.Mp3Encoder(2, sampleRate, 96)
const chunks = []
for (let i = 0; i < length; i += 1152) {
  const encoded = encoder.encodeBuffer(left.subarray(i, i + 1152), right.subarray(i, i + 1152))
  if (encoded.length) chunks.push(Buffer.from(encoded))
}
const final = encoder.flush()
if (final.length) chunks.push(Buffer.from(final))
const output = path.resolve(__dirname, '..', 'public', 'audio', 'vice-ambience.mp3')
fs.mkdirSync(path.dirname(output), { recursive: true })
fs.writeFileSync(output, Buffer.concat(chunks))
console.log(`${output} ${fs.statSync(output).size} bytes`)
