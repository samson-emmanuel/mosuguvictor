// A slowly morphing shape with rings and dots orbiting it, holding a photo or a cutout.
export function Blob({ children, className = '' }) {
  return (
    <div className={`blob ${className}`}>
      <span className="blob-shape">{children}</span>
      <span className="orbit orbit-a" aria-hidden="true"><i /></span>
      <span className="orbit orbit-b" aria-hidden="true"><i /><i /></span>
    </div>
  )
}

export function Cymbal() {
  return (
    <svg className="object spin" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="#3459f0" />
      {[84, 70, 56, 42].map((r) => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#9db3ff" strokeOpacity=".6" />)}
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx="100" cy="30" r={a % 120 ? 7 : 12} fill="#eef2ff" transform={`rotate(${a} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="24" fill="#9db3ff" /><circle cx="100" cy="100" r="6" fill="#0a0f1e" />
    </svg>
  )
}

export function Snare() {
  return (
    <svg className="object drum" viewBox="0 0 220 200" aria-hidden="true">
      <path d="M20 90v70c0 22 40 38 90 38s90-16 90-38V90z" fill="#3459f0" />
      {[38, 74, 110, 146, 182].map((x) => <path key={x} d={`M${x} ${x === 110 ? 130 : x === 74 || x === 146 ? 126 : 114}v58`} stroke="#9db3ff" strokeWidth="5" />)}
      <ellipse cx="110" cy="90" rx="92" ry="38" fill="#0a0f1e" /><ellipse cx="110" cy="87" rx="86" ry="33" fill="#fff" />
      <g className="stick"><path d="M112 84 188 12" stroke="#7d99ff" strokeWidth="8" strokeLinecap="round" /><circle cx="110" cy="86" r="7" fill="#7d99ff" /></g>
    </svg>
  )
}

export function Dashes({ flip }) {
  return (
    <svg className="dashes" viewBox="0 0 120 130" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M4 6c70 0 112 30 104 104" fill="none" stroke="#9db3ff" strokeWidth="2" strokeDasharray="6 7" />
      <path d="m99 100 8 13 11-11" fill="none" stroke="#9db3ff" strokeWidth="2" />
    </svg>
  )
}
