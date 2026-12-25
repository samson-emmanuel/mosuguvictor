import { renderToString } from 'react-dom/server'
import { view } from './render.jsx'

export const render = (page) => renderToString(view(page))
