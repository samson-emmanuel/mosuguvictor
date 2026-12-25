import { useRef, useState } from 'react'
import PageHead from '../PageHead.jsx'
import Player from '../Player.jsx'
import { links, videos } from '../content.js'

export default function Performances() {
  const top = useRef(null)
  const [current, setCurrent] = useState(videos[0])
  const [started, setStarted] = useState(false)
  const pick = (v) => {
    setCurrent(v)
    setStarted(true)
    top.current.scrollIntoView({ block: 'start' })
  }
  return (
    <>
      <PageHead title="Performances" image="/images/hallelujah.jpg" position="26% 50%">
        <a className="btn" href={links.youtube}>More on YouTube</a>
      </PageHead>
      <section className="wrap performances">
        <div ref={top} className="player-anchor">
          <Player video={current} started={started} onStart={() => setStarted(true)} />
        </div>
        <ul className="programme">
          {videos.map((v) => (
            <li key={v.id}>
              <button onClick={() => pick(v)} aria-current={v.id === current.id || undefined}>
                <img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" width="320" height="180" />
                <span><strong>{v.title}</strong>{v.note}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
