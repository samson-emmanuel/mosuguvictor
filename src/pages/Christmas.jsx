import { christmas } from '../content.js'

export default function Christmas() {
  return (
    <main className="note">
      <div className="note-text">
        <h1>{christmas.greeting}</h1>
        {christmas.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <p className="note-sign">{christmas.signature}</p>
        <a className="btn btn-light" href="/">Open your website</a>
      </div>
      <img src="/images/portrait.jpg" alt="Victor in a dusty pink jacket and orange glasses" width="900" height="900" />
    </main>
  )
}
