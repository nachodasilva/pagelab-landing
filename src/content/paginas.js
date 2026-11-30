// Contenido propio de cada landing por intención (Google Ads). Cada bloque
// lleva la keyword del grupo de anuncios en su H2 y en el primer párrafo.
import { PLANES, PRECIO_LANDING, PRECIO_SITIO, formatCLP } from '../config';

export const BLOQUES = {
  'landing-page': [
    {
      eyebrow: 'Landing pages',
      h2: 'Diseño de landing pages para pymes y campañas',
      p: `Una landing page es una página web de una sola sección larga, pensada para que quien llega haga una sola cosa: escribirte, cotizar o reservar. Hacemos el diseño de tu landing page con textos escritos por nosotros, botón de WhatsApp y formulario, y queda terminada en ${PLANES.landing.plazo}.`,
      items: [
        { t: 'Una página, un objetivo.', d: 'Hasta 6 secciones ordenadas para que el visitante te contacte, sin distracciones.' },
        { t: 'Pensada para el celular.', d: 'Se ve y funciona bien en el teléfono, que es desde donde llega la mayoría de la gente desde un anuncio.' },
        { t: 'Lista para tus anuncios.', d: 'Queda preparada para medir cuántos contactos te trae cada campaña.' },
      ],
    },
    {
      eyebrow: 'Para qué sirve',
      h2: '¿Para qué sirve una landing page?',
      p: 'Una landing page sirve cuando necesitas resultados rápidos con un mensaje claro. Estos son los usos más comunes:',
      items: [
        { t: 'Campañas de Google o Meta.', d: 'Llevas a la gente de tu anuncio a una página que habla justo de lo que buscó, en vez de a tu Instagram o a una web genérica.' },
        { t: 'Lanzamientos.', d: 'Un producto, servicio o evento nuevo con su propia página, lista en días y no en meses.' },
        { t: 'Captar contactos.', d: 'Cada visita tiene un camino claro: escribirte por WhatsApp o dejar sus datos en el formulario.' },
      ],
    },
  ],
  'sitio-web': [
    {
      eyebrow: 'Páginas incluidas',
      h2: 'Qué páginas incluye tu sitio web',
      p: `Tu sitio web incluye hasta 5 páginas, cada una con su propio objetivo, y queda terminado en ${PLANES.sitio.plazo}. Esta es la estructura que mejor funciona para una pyme:`,
      items: [
        { t: 'Inicio.', d: 'Quién eres, qué haces y por qué elegirte, en pocos segundos.' },
        { t: 'Servicios.', d: 'Cada servicio explicado con claridad, para que el cliente sepa qué contratar.' },
        { t: 'Nosotros.', d: 'Tu historia, tu equipo y lo que te diferencia. Genera confianza.' },
        { t: 'Contacto.', d: 'WhatsApp, formulario, dirección y mapa, todo en un solo lugar.' },
        { t: '+1 a tu elección.', d: 'Preguntas frecuentes, portafolio, equipo o una página para tu servicio principal.' },
      ],
    },
    {
      eyebrow: 'Cuál te conviene',
      h2: '¿Sitio web o landing page?',
      p: 'Un sitio web te conviene si tienes varios servicios que explicar y quieres aparecer en Google con distintas búsquedas. Si vendes un solo servicio o vas a hacer una campaña, una landing page puede bastar.',
      items: [
        { t: `Sitio web: ${formatCLP(PRECIO_SITIO)}.`, d: `Hasta 5 páginas, ideal para negocios con varios servicios. Terminado en ${PLANES.sitio.plazo}.` },
        { t: `Landing page: ${formatCLP(PRECIO_LANDING)}.`, d: `Una página enfocada en un objetivo, ideal para campañas. Terminada en ${PLANES.landing.plazo}.` },
      ],
    },
  ],
};

// /precios: rangos referenciales del mercado chileno (guías de precios 2026
// publicadas por agencias y empresas de hosting). Revisar una vez al año.
export const MERCADO = [
  { quien: 'Hacerla tú (Wix, Squarespace u otra plataforma)', precio: 'Plan mensual + tu tiempo', nota: 'Pagas todos los meses y los textos, el diseño y Google los resuelves tú.' },
  { quien: 'Freelancer', precio: '$150.000 a $800.000', nota: 'Varía mucho según la experiencia. Textos, dominio y alojamiento suelen cotizarse aparte.' },
  { quien: 'Agencia', precio: '$600.000 a $4.000.000', nota: 'Más páginas y reuniones, con plazos de semanas o meses.' },
];
