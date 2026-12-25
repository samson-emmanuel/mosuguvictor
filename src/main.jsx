import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/red-hat-display'
import '@fontsource-variable/red-hat-text'
import './styles.css'
import { view } from './render.jsx'

const root = document.getElementById('root')
const app = view(root.dataset.page)

// Built pages already contain their content; the dev server starts empty.
if (root.childElementCount) hydrateRoot(root, app)
else createRoot(root).render(app)
