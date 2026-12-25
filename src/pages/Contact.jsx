import { useState } from 'react'
import PageHead from '../PageHead.jsx'
import { links, whatsapp } from '../content.js'

export default function Contact() {
  const [status, setStatus] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const text = [
      `Hi Victor, this is ${f.name}. I'd like to talk about ${f.kind}.`,
      f.when && `Date: ${f.when}`,
      f.where && `Place: ${f.where}`,
      f.details,
    ].filter(Boolean).join('\n')

    if (whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
      return
    }
    const copying = navigator.clipboard?.writeText(text) ?? Promise.reject()
    window.open(links.instagramDM, '_blank', 'noopener')
    try {
      await copying
      setStatus('Your message is copied. Paste it into the Instagram chat that just opened.')
    } catch {
      setStatus(`Instagram is open, but the message could not be copied. Here it is:\n${text}`)
    }
  }

  return (
    <>
      <PageHead title="Contact" image="/images/paiste.jpg" position="24% 50%" />
      <section className="contact wrap">
        <div>
          <p className="lead">
            Victor is available for concerts, church events, tours, studio sessions, music direction
            and lessons.
          </p>
          <p>
            For drums recorded remotely, <a href={links.airgigs}>hire him on AirGigs</a>. You can also
            message him on <a href={links.instagram}>Instagram</a> or <a href={links.facebook}>Facebook</a>.
          </p>
        </div>
        <form onSubmit={submit}>
          <label>Your name<input name="name" required autoComplete="name" /></label>
          <label>Enquiry
            <select name="kind" defaultValue="a live performance">
              <option value="a live performance">Live performance</option>
              <option value="a recording session">Recording session</option>
              <option value="music direction">Music direction</option>
              <option value="drum lessons">Drum lessons</option>
            </select>
          </label>
          <label>Date<input name="when" type="date" /></label>
          <label>City or venue<input name="where" /></label>
          <label className="wide">Details<textarea name="details" rows="5" /></label>
          <div className="wide">
            <button className="btn">{whatsapp ? 'Send on WhatsApp' : 'Copy message and open Instagram'}</button>
            <p className="status" role="status">{status}</p>
          </div>
        </form>
      </section>
    </>
  )
}
