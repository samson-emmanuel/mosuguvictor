import Layout from './Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Performances from './pages/Performances.jsx'
import Gallery from './pages/Gallery.jsx'
import Contact from './pages/Contact.jsx'
import Christmas from './pages/Christmas.jsx'
import Kit from './Kit.jsx'

const views = { home: Home, about: About, performances: Performances, gallery: Gallery, 'drum-kit': Kit, contact: Contact }

export function view(page) {
  if (page === 'christmas') return <Christmas />
  const View = views[page]
  return <Layout page={page}><View /></Layout>
}
