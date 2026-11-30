// Entrada del prerender: dibuja cada ruta pública a HTML en el build.
import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import AppRoutes from './routes.jsx'
import './fonts.css'

export { PRERENDER_ROUTES, headFor, headNoIndex } from './seo.js'

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </React.StrictMode>,
  )
}
