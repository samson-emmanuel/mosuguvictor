import PageHead from '../PageHead.jsx'
import { Reveal } from '../motion.jsx'
import { artists, links } from '../content.js'

export default function About() {
  return (
    <>
      <PageHead title="About" image="/images/experience-2023.jpg" position="78% 50%" />
      <section className="story wrap">
        <Reveal as="figure">
          <img src="/images/portrait.jpg" alt="Victor in a dusty pink jacket and orange glasses" width="1600" height="1601" />
        </Reveal>
        <div className="story-text">
          <p className="lead">
            Victor grew up in Kogi State and moved to Lagos to play. Many people met him through
            their phones first: he posted clips of himself drumming, and they travelled.
          </p>
          <p>
            Then came the stages. He played behind Yemi Alade and became resident drummer at House on
            the Rock, the church that hosts The Experience, the biggest gospel concert in the world.
          </p>
          <p>
            After more than twenty years of playing, he is as comfortable in a worship set as he is in
            Afropop or jazz. He also directs bands, teaches, and releases music of his own.
          </p>
        </div>
        <dl>
          <div><dt>Cymbals</dt><dd><a href={links.paiste}>Paiste</a>, artist since May 2021</dd></div>
          <div><dt>Sticks</dt><dd>Agner</dd></div>
          <div><dt>In-ear monitors</dt><dd>MEE audio</dd></div>
        </dl>
      </section>

      <section className="artists">
        <div className="wrap">
          <h2>Artists he has played for</h2>
          {Object.entries(artists).map(([group, names]) => (
            <Reveal className="group" key={group}>
              <h3>{group}</h3>
              <ul>{names.map((n) => <li key={n}>{n}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
