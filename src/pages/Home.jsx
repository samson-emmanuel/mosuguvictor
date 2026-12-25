import { useEffect } from 'react'
import { Blob, Cymbal, Dashes, Snare } from '../Shapes.jsx'
import { Reveal, prefersCalm, useSlides } from '../motion.jsx'
import { artists, slides } from '../content.js'

const names = Object.values(artists).flat()

const story = [
  ['Kogi State', 'Victor was born and raised here. He has now been playing for more than twenty years.'],
  ['Lagos', 'He moved to the city to play, and the clips he posted of himself drumming travelled far.'],
  ['The Experience', 'He became resident drummer at House on the Rock, the church behind the biggest gospel concert in the world.'],
]

function Slider() {
  const count = slides.length
  const { index, setIndex, playing, setPlaying } = useSlides(count, 5000)
  useEffect(() => { if (!prefersCalm()) setPlaying(true) }, [setPlaying])
  const go = (n) => setIndex((index + n + count) % count)
  const place = (i) => {
    const d = (i - index + count) % count
    return d === 0 ? 'now' : d === 1 ? 'next' : d === count - 1 ? 'prev' : 'away'
  }
  return (
    <div className="slider">
      <div className="circles">
        {slides.map((s, i) => (
          <img key={s.src} className={place(i)} src={s.src} alt={s.alt} loading="lazy" aria-hidden={i !== index} style={{ objectPosition: s.position }} />
        ))}
        <span className="orbit orbit-a" aria-hidden="true"><i /></span>
      </div>
      <p className="slider-caption">{slides[index].caption}</p>
      <div className="slider-controls">
        <button onClick={() => go(-1)} aria-label="Previous photo"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
        <button className="pause" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
        <button onClick={() => go(1)} aria-label="Next photo"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="layers">
      <section className="layer hero grad">
        <div className="wrap">
          <div className="hero-text">
            <h1><span>Mosugu</span> <span>Victor</span></h1>
            <p>Drummer and music director. The heartbeat behind gospel, Afropop and jazz.</p>
            <div className="actions">
              <a className="btn btn-white" href="/contact/">Book Victor</a>
              <a className="link" href="/performances/">Watch performances</a>
            </div>
          </div>
          <div className="hero-figure">
            <Blob />
            <img src="/images/victor-cutout.webp" srcSet="/images/victor-cutout-760.webp 760w, /images/victor-cutout.webp 1500w" sizes="(max-width: 820px) 90vw, 42vw" alt="Victor in a dusty pink jacket and orange glasses, smiling" width="1500" height="1553" fetchPriority="high" />
          </div>
        </div>
        <div className="ticker" role="group" aria-label="Artists he has played for">
          <div>
            {[0, 1].map((n) => (
              <ul key={n} aria-hidden={n === 1}>{names.map((a) => <li key={a}>{a}</li>)}</ul>
            ))}
          </div>
        </div>
      </section>

      <section className="layer journey">
        <div className="under wrap">
          <div className="journey-photo">
            <Blob><img src="/images/studio.jpg" alt="Victor in profile, sticks raised over a studio kit" loading="lazy" /></Blob>
          </div>
          <div>
            <h2>From Kogi to the biggest gospel concert in the world</h2>
            <ol>
              {story.map(([place, text], i) => (
                <Reveal as="li" key={place}>
                  <span className="step" aria-hidden="true">{i + 1}</span>
                  <div><h3>{place}</h3><p>{text}</p></div>
                  {i < story.length - 1 && <Dashes flip={i % 2 === 1} />}
                </Reveal>
              ))}
            </ol>
            <a className="btn" href="/about/">Read his story</a>
          </div>
        </div>
      </section>

      <section className="layer explore grad">
        <div className="under wrap">
          <h2>See it, hear it, play it</h2>
          <div className="cards">
            <Reveal as="a" className="card" href="/performances/">
              <h3>Performances</h3><p>Eight videos, on stage and in the studio.</p>
              <span className="more">Watch</span><Cymbal />
            </Reveal>
            <Reveal as="a" className="card" href="/gallery/">
              <h3>Gallery</h3><p>Photos from Lagos, Nottingham and beyond.</p>
              <span className="more">Look</span>
              <img className="object photo" src="/images/experience-2023.jpg" alt="" loading="lazy" />
            </Reveal>
            <Reveal as="a" className="card" href="/drum-kit/">
              <h3>Drum kit</h3><p>A kit you can play with your keyboard or fingers.</p>
              <span className="more">Play</span><Snare />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="layer onstage">
        <div className="under wrap">
          <h2>On stage</h2>
          <Slider />
        </div>
      </section>

      <section className="layer closing">
        <img className="backdrop" src="/images/paiste.jpg" alt="" loading="lazy" />
        <div className="wrap">
          <Reveal>
            <h2>Planning a concert, a recording or a tour?</h2>
            <a className="btn btn-white" href="/contact/">Get in touch</a>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
