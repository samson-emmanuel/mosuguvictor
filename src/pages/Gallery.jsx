import { useRef } from 'react'
import PageHead from '../PageHead.jsx'
import { Reveal, useSlides } from '../motion.jsx'
import { photos } from '../content.js'

export default function Gallery() {
  const box = useRef(null)
  const { index, setIndex, playing, setPlaying } = useSlides(photos.length, 3500)
  const photo = photos[index]
  const step = (n) => setIndex((index + n + photos.length) % photos.length)
  const open = (i, play) => { setIndex(i); setPlaying(play); box.current.showModal() }
  const keys = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }
  return (
    <>
      <PageHead title="Gallery" image="/images/purple-stage.jpg" position="38% 50%">
        <button className="btn" onClick={() => open(0, true)}>Play slideshow</button>
      </PageHead>
      <section className="photos wrap">
        {photos.map((p, i) => (
          <Reveal as="figure" key={p.src}>
            <button onClick={() => open(i, false)} aria-label={`Open photo: ${p.alt}`}>
              <img src={p.src} alt={p.alt} loading={i > 2 ? 'lazy' : undefined} style={{ objectPosition: p.position }} />
            </button>
            <figcaption>{p.caption}</figcaption>
          </Reveal>
        ))}
      </section>
      <dialog
        ref={box}
        aria-label="Slideshow"
        onKeyDown={keys}
        onClose={() => setPlaying(false)}
        onClick={(e) => e.target === e.currentTarget && box.current.close()}
      >
        <img key={photo.src} src={photo.src} alt={photo.alt} />
        <div>
          <span>{photo.caption} ({index + 1} of {photos.length})</span>
          <span className="controls">
            <button className="link" onClick={() => step(-1)}>Previous</button>
            <button className="link" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
            <button className="link" onClick={() => step(1)}>Next</button>
            <button className="link close" onClick={() => box.current.close()}>Close</button>
          </span>
        </div>
      </dialog>
    </>
  )
}
