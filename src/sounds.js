// Drum sounds synthesised with the Web Audio API, so there are no files to load.
let ctx, out, noise

export function audio() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    const comp = ctx.createDynamicsCompressor()
    out = ctx.createGain()
    out.gain.value = 0.8
    out.connect(comp).connect(ctx.destination)
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function env(t, peak, decay) {
  const g = ctx.createGain()
  g.gain.setValueAtTime(peak, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + decay)
  g.connect(out)
  return g
}

function tone(t, from, to, sweep, decay, peak, type = 'sine') {
  const o = ctx.createOscillator()
  o.type = type
  o.frequency.setValueAtTime(from, t)
  o.frequency.exponentialRampToValueAtTime(to, t + sweep)
  o.connect(env(t, peak, decay))
  o.start(t)
  o.stop(t + decay)
}

function hiss(t, type, freq, decay, peak) {
  const s = ctx.createBufferSource()
  s.buffer = noise
  s.loop = true
  const f = ctx.createBiquadFilter()
  f.type = type
  f.frequency.value = freq
  s.connect(f).connect(env(t, peak, decay))
  s.start(t, Math.random())
  s.stop(t + decay)
}

// Inharmonic square waves give cymbals their metal.
function metal(t, base, decay, peak) {
  const f = ctx.createBiquadFilter()
  f.type = 'highpass'
  f.frequency.value = 6000
  f.connect(env(t, peak, decay))
  for (const r of [2, 3, 4.16, 5.43, 6.79, 8.21]) {
    const o = ctx.createOscillator()
    o.type = 'square'
    o.frequency.value = base * r
    o.connect(f)
    o.start(t)
    o.stop(t + decay)
  }
}

const voices = {
  kick: (t) => { tone(t, 150, 46, 0.09, 0.42, 1); hiss(t, 'lowpass', 1800, 0.02, 0.5) },
  snare: (t) => { tone(t, 240, 170, 0.05, 0.16, 0.5, 'triangle'); hiss(t, 'highpass', 1600, 0.2, 0.55) },
  hat: (t) => { metal(t, 42, 0.06, 0.22); hiss(t, 'highpass', 8000, 0.05, 0.22) },
  open: (t) => { metal(t, 42, 0.4, 0.2); hiss(t, 'highpass', 7500, 0.35, 0.18) },
  tom1: (t) => { tone(t, 250, 165, 0.12, 0.38, 0.75); hiss(t, 'lowpass', 2500, 0.03, 0.2) },
  tom2: (t) => { tone(t, 200, 125, 0.13, 0.45, 0.8); hiss(t, 'lowpass', 2200, 0.03, 0.2) },
  floor: (t) => { tone(t, 145, 82, 0.15, 0.65, 0.9); hiss(t, 'lowpass', 1800, 0.03, 0.2) },
  crash: (t) => { metal(t, 51, 1.3, 0.16); hiss(t, 'highpass', 4500, 1.6, 0.32) },
  ride: (t) => { metal(t, 62, 0.8, 0.14); tone(t, 3100, 3080, 0.1, 0.25, 0.06, 'triangle') },
}

export function hit(name, when) {
  const c = audio()
  voices[name](when ?? c.currentTime)
}
