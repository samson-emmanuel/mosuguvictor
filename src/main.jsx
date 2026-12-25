import { createRoot } from 'react-dom/client'
import '@fontsource-variable/red-hat-display'
import '@fontsource-variable/red-hat-text'
import './styles.css'
import Layout from './Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Performances from './pages/Performances.jsx'
import Gallery from './pages/Gallery.jsx'
import Contact from './pages/Contact.jsx'
import Christmas from './pages/Christmas.jsx'
import Kit from './Kit.jsx'

const pages = { home: Home, about: About, performances: Performances, gallery: Gallery, 'drum-kit': Kit, contact: Contact }

const root = document.getElementById('root')
const { page } = root.dataset
const Page = pages[page]

createRoot(root).render(
  page === 'christmas' ? <Christmas /> : <Layout page={page}><Page /></Layout>,
)
