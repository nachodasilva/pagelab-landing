// ─── SEO: head de cada página pública y datos estructurados (JSON-LD) ───────
// Se escribe dentro del HTML generado en el build (scripts/prerender.mjs), así
// Google y los bots de IA lo leen sin ejecutar JavaScript. Títulos, precios y
// plazos salen de config.js / variants.js para que nunca queden desalineados.

import {
  PLANES, PRECIO_LANDING, PRECIO_SITIO, WHATSAPP_NUMBER, RAZON_SOCIAL, RUT_EMPRESA,
  PERFILES_SOCIALES, formatCLP,
} from './config';
import { VARIANTS } from './variants';
import { FAQS, FAQS_COSTOS } from './content/faqs';

export const SITE_URL = 'https://pagelab.cl';
const ORG_ID = `${SITE_URL}/#organizacion`;

// Rutas que se prerenderizan (cada una genera su propio HTML)
export const PRERENDER_ROUTES = ['/', '/landing-page', '/sitio-web', '/portafolio', '/precios', '/terminos'];

const TERMINOS = {
  title: 'Términos y Condiciones | Pagelab',
  description: `Términos y Condiciones del servicio Pagelab, de ${RAZON_SOCIAL}.`,
};

const PAGES = {
  '/': { ...VARIANTS.home, og: 'home' },
  '/landing-page': { ...VARIANTS['landing-page'], og: 'landing-page' },
  '/sitio-web': { ...VARIANTS['sitio-web'], og: 'sitio-web' },
  '/portafolio': { ...VARIANTS.portafolio, og: 'portafolio' },
  '/precios': { ...VARIANTS.precios, og: 'home' },
  '/terminos': { ...TERMINOS, og: 'home' },
};

export const canonicalUrl = (path) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);

// ── JSON-LD ─────────────────────────────────────────────────────────────────
const organizacion = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': ORG_ID,
      name: 'Pagelab',
      url: `${SITE_URL}/`,
      description: `Pagelab hace páginas web para pymes y profesionales independientes en Chile: landing en ${PLANES.landing.plazo} y sitio web en ${PLANES.sitio.plazo}, con textos, dominio .cl y Google Maps incluidos.`,
      telephone: `+${WHATSAPP_NUMBER}`,
      priceRange: `${formatCLP(PRECIO_LANDING)} - ${formatCLP(PRECIO_SITIO)}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Providencia', addressRegion: 'Región Metropolitana', addressCountry: 'CL' },
      areaServed: { '@type': 'Country', name: 'Chile' },
      parentOrganization: { '@type': 'Organization', name: RAZON_SOCIAL, taxID: RUT_EMPRESA },
      sameAs: PERFILES_SOCIALES,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#sitio`,
      url: `${SITE_URL}/`,
      name: 'Pagelab',
      inLanguage: 'es-CL',
      publisher: { '@id': ORG_ID },
    },
  ],
});

const servicio = ({ name, serviceType, path, precio, description }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  serviceType,
  url: canonicalUrl(path),
  provider: { '@id': ORG_ID },
  areaServed: { '@type': 'Country', name: 'Chile' },
  description,
  offers: {
    '@type': 'Offer',
    price: String(precio),
    priceCurrency: 'CLP',
    priceSpecification: { '@type': 'PriceSpecification', price: String(precio), priceCurrency: 'CLP', valueAddedTaxIncluded: true },
    availability: 'https://schema.org/InStock',
    url: canonicalUrl(path),
  },
});

const faqPage = (lista = FAQS) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: lista.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});

export function jsonLdFor(path) {
  const bloques = [organizacion()];
  if (path === '/') bloques.push(faqPage());
  if (path === '/precios') bloques.push(faqPage(FAQS_COSTOS), servicioLanding(), servicioSitio());
  if (path === '/landing-page') {
    bloques.push(servicioLanding());
  }
  if (path === '/sitio-web') {
    bloques.push(servicioSitio());
  }
  return bloques;
}

// Servicio de cada plan; url = la landing propia del plan
const servicioLanding = () => servicio({
  name: `${PLANES.landing.nombre} (landing page)`,
  serviceType: 'Diseño de landing page',
  path: '/landing-page',
  precio: PRECIO_LANDING,
  description: `Landing page de hasta 6 secciones terminada en ${PLANES.landing.plazo} desde el brief, con textos, botón de WhatsApp, formulario, Google Maps, dominio .cl el primer año, hosting y SSL.`,
});

const servicioSitio = () => servicio({
  name: `${PLANES.sitio.nombre} (sitio web de hasta 5 páginas)`,
  serviceType: 'Diseño de sitio web',
  path: '/sitio-web',
  precio: PRECIO_SITIO,
  description: `Sitio web de hasta 5 páginas terminado en ${PLANES.sitio.plazo} desde el brief, con textos, formulario, Google Maps, dominio .cl el primer año, hosting, SSL y 2 rondas de cambios.`,
});

// ── Etiquetas del <head> ────────────────────────────────────────────────────
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// JSON dentro de <script>: "<" escapado para que nunca cierre la etiqueta
const jsonScript = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

export function headFor(path) {
  const page = PAGES[path];
  if (!page) return '';
  const url = canonicalUrl(path);
  const image = `${SITE_URL}/og/${page.og}.png`;
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="es_CL" />`,
    `<meta property="og:site_name" content="Pagelab" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...jsonLdFor(path).map(jsonScript),
  ].join('\n    ');
}

// Para /pagar, /gracias, /brief y /brief-recibido (no se indexan)
export const headNoIndex = () => [
  '<title>Pagelab</title>',
  '<meta name="robots" content="noindex" />',
].join('\n    ');
