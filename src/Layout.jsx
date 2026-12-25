import { useState } from 'react'
import { links } from './content.js'

const nav = [
  ['about', 'About'],
  ['performances', 'Performances'],
  ['gallery', 'Gallery'],
  ['drum-kit', 'Drum kit'],
  ['contact', 'Contact'],
]

export default function Layout({ page, children }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="top wrap">
        <a className="wordmark" href="/" aria-current={page === 'home' ? 'page' : undefined}>Mosugu Victor</a>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
          {nav.map(([slug, label]) => (
            <a key={slug} href={`/${slug}/`} aria-current={page === slug ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
      </header>
      <main>{children}</main>
      <footer>
        <div className="wrap">
          <a className="wordmark" href="/">Mosugu Victor</a>
          <p>Portrait: @sec_pixels. Stage photo: TheDrumHub.</p>
          <nav aria-label="Social">
            <a href={links.instagram}>Instagram</a>
            <a href={links.youtube}>YouTube</a>
            <a href={links.facebook}>Facebook</a>
          </nav>
        </div>
      </footer>
    </>
  )
}
