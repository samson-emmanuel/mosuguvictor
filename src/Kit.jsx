import { useCallback, useEffect, useRef, useState } from 'react'
import PageHead from './PageHead.jsx'
import { audio, hit } from './sounds.js'

const KEYS = { a: 'hat', s: 'open', d: 'snare', f: 'kick', j: 'tom1', k: 'tom2', l: 'floor', e: 'crash', i: 'ride' }

// Twelve steps of 12/8, the feel under most African praise sets.
const GROOVE = {
  ride: [0, 2, 4, 5, 7, 9, 11],
  kick: [0, 5, 6, 11],
  snare: [3, 9],
  tom2: [7],
  floor: [8, 10],
}
const STEP = 0.155

const DRUMS = [
  { id: 'tom1', key: 'J', label: 'High tom', x: 425, y: 215, r: 70, color: '#a9bcff' },
  { id: 'tom2', key: 'K', label: 'Mid tom', x: 580, y: 215, r: 77, color: '#7d99ff' },
  { id: 'snare', key: 'D', label: 'Snare', x: 385, y: 420, r: 88, color: '#eef2ff' },
  { id: 'floor', key: 'L', label: 'Floor tom', x: 680, y: 410, r: 106, color: '#5b7cff' },
]
const CYMBALS = [
  { id: 'crash', key: 'E', label: 'Crash', x: 215, y: 140, r: 122, holes: true },
  { id: 'hat', key: 'A', label: 'Hi-hat', x: 190, y: 385, r: 92 },
  { id: 'ride', key: 'I', label: 'Ride', x: 830, y: 165, r: 138 },
]

export default function Kit() {
  const svg = useRef(null)
  const section = useRef(null)
  const inView = useRef(false)
  const [playing, setPlaying] = useState(false)

  const flash = useCallback((id) => {
    const el = svg.current?.querySelector(`[data-id="${id === 'open' ? 'hat' : id}"] .move`)
    el?.getAnimations().forEach((a) => a.cancel())
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    el?.animate(
      calm
        ? [{ opacity: 0.6 }, { opacity: 1 }]
        : [{ transform: 'scale(.94)', filter: 'brightness(1.25)' }, { transform: 'scale(1)', filter: 'none' }],
      { duration: 220, easing: 'ease-out' },
    )
  }, [])

  const strike = useCallback((id) => { hit(id); flash(id) }, [flash])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      inView.current = e.isIntersecting
      if (!e.isIntersecting) setPlaying(false)
    }, { threshold: 0.2 })
    io.observe(section.current)
    const down = (e) => {
      if (!inView.current || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.target.closest('input, textarea, select')) return
      const id = KEYS[e.key.toLowerCase()]
      if (id) strike(id)
    }
    window.addEventListener('keydown', down)
    return () => { io.disconnect(); window.removeEventListener('keydown', down) }
  }, [strike])

  useEffect(() => {
    if (!playing) return
    const ctx = audio()
    let step = 0
    let next = ctx.currentTime + 0.08
    const timers = new Set()
    const tick = setInterval(() => {
      // After a stall, skip ahead rather than playing every missed hit at once.
      if (next < ctx.currentTime) next = ctx.currentTime + 0.02
      while (next < ctx.currentTime + 0.12) {
        for (const [id, steps] of Object.entries(GROOVE)) {
          if (!steps.includes(step)) continue
          hit(id, next)
          const t = setTimeout(() => { timers.delete(t); flash(id) }, (next - ctx.currentTime) * 1000)
          timers.add(t)
        }
        next += STEP
        step = (step + 1) % 12
      }
    }, 25)
    return () => { clearInterval(tick); timers.forEach(clearTimeout) }
  }, [playing, flash])

  const pad = (d) => ({
    'data-id': d.id,
    className: 'piece',
    role: 'button',
    tabIndex: 0,
    'aria-label': d.label,
    onPointerDown: () => strike(d.id),
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) strike(d.id) }
    },
  })

  return (
    <div className="kit" ref={section}>
      <PageHead title="Drum kit">
        <div className="kit-help">
          <p>Tap the drums, or use the letters on your keyboard. S opens the hi-hat.</p>
          <button className="btn" aria-pressed={playing} onClick={() => setPlaying(!playing)}>
            {playing ? 'Stop the groove' : 'Play a 12/8 groove'}
          </button>
        </div>
      </PageHead>

      <div className="wrap"><svg ref={svg} viewBox="60 0 930 540" className="kit-svg" role="group" aria-label="Playable drum kit">
        <defs>
          <radialGradient id="brass">
            <stop offset="0" stopColor="#f7f8fc" /><stop offset=".2" stopColor="#b9c1d6" />
            <stop offset=".24" stopColor="#d9deeb" /><stop offset="1" stopColor="#a3adc6" />
          </radialGradient>
        </defs>

        <g {...pad({ id: 'kick', label: 'Kick drum' })}>
          <g className="move">
            <rect x="395" y="14" width="215" height="215" rx="10" fill="#3459f0" />
            <rect x="395" y="14" width="215" height="17" rx="6" fill="#eef2ff" />
            <text x="502" y="98" className="key key-light">F</text>
          </g>
        </g>

        {DRUMS.map((d) => (
          <g key={d.id} {...pad(d)}>
            <g className="move">
              <circle cx={d.x} cy={d.y} r={d.r} fill="#eef2ff" />
              <circle cx={d.x} cy={d.y} r={d.r - 6} fill="#0a0f1e" />
              <circle cx={d.x} cy={d.y} r={d.r - 10} fill={d.color} />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <rect key={a} x={d.x - 5} y={d.y - d.r - 3} width="10" height="13" rx="2" fill="#8b97b8" transform={`rotate(${a + 22} ${d.x} ${d.y})`} />
              ))}
              <text x={d.x} y={d.y + 11} className="key">{d.key}</text>
            </g>
          </g>
        ))}

        {CYMBALS.map((c) => (
          <g key={c.id} {...pad(c)}>
            <g className="move">
              <circle cx={c.x} cy={c.y} r={c.r} fill="url(#brass)" />
              {[0.42, 0.56, 0.7, 0.84].map((k) => (
                <circle key={k} cx={c.x} cy={c.y} r={c.r * k} fill="none" stroke="#5c6787" strokeOpacity=".45" />
              ))}
              {c.holes && [0, 60, 120, 180, 240, 300].map((a) => (
                <circle key={a} cx={c.x} cy={c.y - c.r * 0.72} r={a % 120 ? 9 : 15} fill="#121a30" transform={`rotate(${a + 20} ${c.x} ${c.y})`} />
              ))}
              <circle cx={c.x} cy={c.y} r="6" fill="#1f1b1e" />
              <text x={c.x} y={c.y + c.r * 0.5 + 10} className="key">{c.key}</text>
            </g>
          </g>
        ))}
      </svg></div>
    </div>
  )
}
