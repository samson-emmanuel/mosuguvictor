import PageHead from '../PageHead.jsx'
import { email, links, phone, whatsapp } from '../content.js'

export default function Contact() {
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const text = [
      `Hi Victor, this is ${f.name}. I'd like to talk about ${f.kind}.`,
      f.when && `Date: ${f.when}`,
      f.where && `Place: ${f.where}`,
      f.details,
    ].filter(Boolean).join('\n')

    if (e.nativeEvent.submitter?.value === 'email') {
      const subject = `Booking enquiry from ${f.name}`
      window.open(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`, '_self')
    } else {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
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
          <dl>
            <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${whatsapp}`}>{phone}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>
          </dl>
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
          <div className="wide send">
            <button className="btn" value="whatsapp">Send on WhatsApp</button>
            <button className="btn btn-quiet" value="email">Send by email</button>
          </div>
        </form>
      </section>
    </>
  )
}
