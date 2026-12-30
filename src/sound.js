import {asset} from './asset.js'
// The sound button is the only way to create an audio context or load effects.
// [recording, playback rate, relative gain, optional delay matching the CSS]
const cues = {
  bloom:    ['bloom',  1,   1, .14],
  magnify:  ['focus',  .93, 1],
  packet:   ['packet', 1,   1],
  dish:     ['dish',   1,   1],
  sample:   ['focus',  1.1, .84],
  receipt:  ['paper',  .84, .92],
  calendar: ['paper',  .56, .9, .06],
  dollar:   ['paper',  .68, .78, .1],
  petals:   ['bloom',  1.2, .62]
}
const recordings = new Set(Object.values(cues).map(([name]) => name))
const sounds = new Map()
let context, loading, active, enabled = false, revision = 0, nextCue = 0

function announce() {
  document.dispatchEvent(new CustomEvent('soundstate', {detail: enabled}))
}

async function load(name) {
  const file = name + '.wav'
  const response = await fetch(new URL(asset('sound/' + file), document.baseURI))
  if (!response.ok) throw new Error('Sound unavailable')
  sounds.set(name, await context.decodeAudioData(await response.arrayBuffer()))
}

function prepare() {
  // Keep the other cues usable if a single asset fails. Retry only missing files.
  if (!loading) {
    const missing = [...recordings].filter(name => !sounds.has(name))
    loading = Promise.allSettled(missing.map(load)).finally(() => { loading = undefined })
  }
  return loading
}

export function stopCue(immediate = false) {
  if (!active) return
  const {source, gain} = active
  active = undefined
  const now = context.currentTime
  if (immediate) {
    gain.gain.value = 0
    source.stop()
  } else {
    gain.gain.setValueAtTime(gain.gain.value, now)
    gain.gain.linearRampToValueAtTime(0, now + .018)
    source.stop(now + .02)
  }
}

function pause() {
  revision++
  stopCue(true)
  nextCue = 0
  context?.suspend().catch(() => {})
}

async function enable() {
  const attempt = ++revision
  try {
    context ??= new (window.AudioContext || window.webkitAudioContext)()
    // Resume within the initiating gesture. Loading never queues playback.
    await Promise.all([context.resume(), prepare()])
    if (sounds.size === 0) throw new Error('No effects available')
  } catch {
    if (attempt !== revision) return
    enabled = false
    pause()
    announce()
    document.dispatchEvent(new Event('soundunavailable'))
  }
}

export async function toggleSound() {
  enabled = !enabled
  announce()
  if (!enabled) pause()
  else if (!document.hidden) await enable()
  return enabled
}

document.addEventListener('visibilitychange', () => {
  if (!enabled) return
  if (document.hidden) pause()
  else enable()
})

export function cue(kind) {
  if (!enabled || document.hidden || context?.state !== 'running' || !cues[kind]) return
  const [name, rate, level, delay = 0] = cues[kind]
  const buffer = sounds.get(name)
  const now = context.currentTime
  // Skip missed or rapid gestures. Never stack sounds or replay them late.
  if (!buffer || active || now < nextCue) return
  const source = context.createBufferSource()
  const gain = context.createGain()
  source.buffer = buffer
  source.playbackRate.value = rate
  gain.gain.value = level
  source.connect(gain).connect(context.destination)
  source.onended = () => {
    if (active?.source === source) active = undefined
    gain.disconnect()
  }
  active = {source, gain}
  nextCue = now + Math.max(.65, delay + buffer.duration / rate + .08)
  source.start(now + delay)
}
