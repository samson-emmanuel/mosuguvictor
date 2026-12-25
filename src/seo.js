// Search and link-preview details for every page.
import { email, links, phone, videos } from './content.js'

// Your live address, with no slash at the end (e.g. 'https://mosuguvictor.com').
// On Vercel and Netlify builds it is detected automatically when left empty.
export const siteUrl = ''

const name = 'Mosugu Victor'
const share = { src: '/images/share.jpg', width: 1200, height: 630, alt: 'Mosugu Victor, drummer and music director, in a dusty pink jacket' }

export const pages = {
  home: {
    path: '/',
    title: 'Mosugu Victor | Nigerian Drummer & Music Director',
    description: 'Victor Mosugu is a Nigerian drummer and music director who has played for Davido, Yemi Alade, Sinach and Nathaniel Bassey. Watch him play and book him.',
  },
  about: {
    path: '/about/',
    label: 'About',
    title: 'About Victor Mosugu, Drummer from Kogi State | Mosugu Victor',
    description: 'From Kogi State to House on the Rock and The Experience in Lagos: the story of drummer Victor Mosugu, his gear, and the artists he has played for.',
  },
  performances: {
    path: '/performances/',
    label: 'Performances',
    title: 'Live Drum Videos & Performances | Mosugu Victor',
    description: 'Watch Mosugu Victor drum live at The Experience 2023, CCI Ikeja and Tape 2026, plus African praise sessions, studio medleys and an interview.',
  },
  gallery: {
    path: '/gallery/',
    label: 'Gallery',
    title: 'Photo Gallery: On Stage & In the Studio | Mosugu Victor',
    description: 'Photos of Nigerian drummer Mosugu Victor on stage at The Experience, in Nottingham with Theophilus Sunday, and in the studio.',
  },
  'drum-kit': {
    path: '/drum-kit/',
    label: 'Drum kit',
    title: 'Play a Virtual Drum Kit Online | Mosugu Victor',
    description: 'Play a free drum kit in your browser with your keyboard or fingers, and hear a 12/8 African praise groove. No download needed.',
  },
  contact: {
    path: '/contact/',
    label: 'Contact',
    title: 'Book a Drummer in Nigeria: Stage & Studio | Mosugu Victor',
    description: 'Book Mosugu Victor for concerts, church events, tours, studio sessions, music direction and drum lessons, or hire him to record drums remotely.',
  },
  christmas: { path: '/christmas/', title: 'Mosugu Victor', private: true },
}

const text = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function structuredData(key, base) {
  const page = pages[key]
  const url = base + page.path
  const person = { '@id': `${base}/#victor` }
  const graph = [
    {
      '@type': 'Person',
      ...person,
      name,
      alternateName: 'Victor Mosugu',
      jobTitle: ['Drummer', 'Music director'],
      description: pages.home.description,
      url: `${base}/`,
      image: `${base}/images/portrait.jpg`,
      nationality: { '@type': 'Country', name: 'Nigeria' },
      birthPlace: { '@type': 'Place', name: 'Kogi State, Nigeria' },
      knowsAbout: ['Drums', 'Gospel music', 'Afropop', 'Jazz', 'Music direction'],
      contactPoint: { '@type': 'ContactPoint', contactType: 'booking', telephone: phone, email },
      sameAs: [links.instagram, links.youtube, links.facebook, links.paiste, links.airgigs],
    },
    { '@type': 'WebSite', '@id': `${base}/#site`, name, alternateName: 'Victor Mosugu', url: `${base}/`, inLanguage: 'en', about: person },
    {
      '@type': { home: 'ProfilePage', about: 'AboutPage', contact: 'ContactPage', gallery: 'CollectionPage', performances: 'CollectionPage' }[key] ?? 'WebPage',
      '@id': `${url}#page`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${base}/#site` },
      ...(key === 'home' ? { mainEntity: person } : { about: person }),
    },
  ]
  if (page.label) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: page.label, item: url },
      ],
    })
  }
  if (key === 'performances') {
    for (const v of videos) {
      graph.push({
        '@type': 'VideoObject',
        name: `Mosugu Victor: ${v.title}`,
        description: `${v.title}. ${v.note}. Drums by Mosugu Victor.`,
        thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`,
        uploadDate: v.uploaded,
        duration: `PT${v.seconds}S`,
        embedUrl: `https://www.youtube.com/embed/${v.id}`,
      })
    }
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

export function headFor(key, base) {
  const page = pages[key]
  const tags = [`<title>${text(page.title)}</title>`]
  if (page.private) return [...tags, '<meta name="robots" content="noindex, nofollow" />'].join('\n    ')

  const meta = (kind, k, v) => tags.push(`<meta ${kind}="${k}" content="${text(String(v))}" />`)
  meta('name', 'description', page.description)
  meta('name', 'robots', 'index, follow, max-image-preview:large, max-video-preview:-1')
  meta('property', 'og:type', key === 'home' ? 'profile' : 'website')
  meta('property', 'og:site_name', name)
  meta('property', 'og:locale', 'en_NG')
  meta('property', 'og:title', page.title)
  meta('property', 'og:description', page.description)
  meta('property', 'og:image', base + share.src)
  meta('property', 'og:image:width', share.width)
  meta('property', 'og:image:height', share.height)
  meta('property', 'og:image:alt', share.alt)
  meta('name', 'twitter:card', 'summary_large_image')
  // These are only valid with a full web address.
  if (base) {
    meta('property', 'og:url', base + page.path)
    tags.push(`<link rel="canonical" href="${text(base + page.path)}" />`)
    tags.push(`<script type="application/ld+json">${structuredData(key, base)}</script>`)
  }
  return tags.join('\n    ')
}

export function sitemap(base) {
  const urls = Object.values(pages).filter((p) => !p.private).map((p) => `  <url><loc>${base}${p.path}</loc></url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

export const robots = (base) => `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}/sitemap.xml\n` : ''}`
