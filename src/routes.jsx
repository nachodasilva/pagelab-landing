import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import App from './App.jsx'
import Brief from './Brief.jsx'
import BriefRecibido from './BriefRecibido.jsx'
import Gracias from './Gracias.jsx'
import Pagar from './Pagar.jsx'
import Terminos from './Terminos.jsx'
import { captureAttribution } from './lib/attribution'

// Rutas compartidas por el navegador (main.jsx) y el prerender (entry-server.jsx)
function AttributionOnRouteChange() {
  const location = useLocation()
  useEffect(() => { captureAttribution() }, [location.pathname, location.search])
  return null
}

export default function AppRoutes() {
  return (
    <>
      <AttributionOnRouteChange />
      <Routes>
        <Route path="/" element={<App variant="home" />} />
        <Route path="/landing-page" element={<App variant="landing-page" />} />
        <Route path="/sitio-web" element={<App variant="sitio-web" />} />
        <Route path="/portafolio" element={<App variant="portafolio" />} />
        <Route path="/precios" element={<App variant="precios" />} />
        <Route path="/pagar" element={<Pagar />} />
        <Route path="/gracias" element={<Gracias />} />
        <Route path="/brief" element={<Brief />} />
        <Route path="/brief-recibido" element={<BriefRecibido />} />
        <Route path="/terminos" element={<Terminos />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
