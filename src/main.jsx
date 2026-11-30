import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes.jsx'
import { captureAttribution } from './lib/attribution'
import './fonts.css'

// Antes del primer render, para que los links de WhatsApp ya lleven la ref.
captureAttribution()

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>
)

// Las páginas públicas llegan prerenderizadas (con todo el texto en el HTML):
// React se "engancha" a ese HTML. /pagar, /gracias, /brief y /brief-recibido
// llegan vacías (404.html) y se dibujan desde cero.
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
