import { useEffect, useRef, useState } from 'react'

export const prefersCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Current slide, advancing on a timer while playing.
export function useSlides(count, ms, startPlaying) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(startPlaying)
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), ms)
    return () => clearTimeout(t)
  }, [index, playing, count, ms])
  return { index, setIndex, playing, setPlaying }
}

// Fades its children up the first time they scroll into view.
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${seen ? 'seen' : ''} ${className}`} {...rest}>{children}</Tag>
}
