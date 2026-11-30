import { PLANES, PRECIO_LANDING, PRECIO_SITIO, CUOTAS_SIN_INTERES, formatCLP } from './config';

const landing = formatCLP(PRECIO_LANDING);
const sitio = formatCLP(PRECIO_SITIO);
const plazoLanding = PLANES.landing.plazo; // "72 horas"
const plazoSitio = PLANES.sitio.plazo; // "5 días hábiles"
const cuotas = `${CUOTAS_SIN_INTERES} cuotas sin interés`;

// Landings por intención para Google Ads. Reutilizan la home y solo cambian
// title y description (también van al HTML prerenderizado y a Open Graph), H1, plan destacado y el mensaje general de WhatsApp.
// h1: null = usa el titular A/B de src/content/landing.js.
// `plan` define el plan al que lleva "Reservar mi cupo" del hero.
export const VARIANTS = {
  home: {
    title: `Página web para pymes en Chile, lista en ${plazoLanding} | Pagelab`,
    description: `Página web para tu pyme en ${plazoLanding}: textos, diseño, dominio .cl y Google Maps incluidos. ${landing} IVA incl. o ${cuotas}.`,
    h1: null,
    featured: 'landing',
    plan: 'landing',
    waMensaje: null,
  },
  'landing-page': {
    title: `Landing page profesional en ${plazoLanding}: ${landing} | Pagelab`,
    description: `Landing page en ${plazoLanding} con textos, diseño y dominio .cl incluidos. ${landing} IVA incl. Si no llega a tiempo, te devolvemos el 100%.`,
    h1: `Tu landing page terminada en 72 horas por ${landing}`,
    featured: 'landing',
    plan: 'landing',
    waMensaje: 'Hola, vi Pagelab y quiero una landing page. ¿Me ayudan a empezar?',
  },
  'sitio-web': {
    title: `Sitio web para pymes en ${plazoSitio}: ${sitio} | Pagelab`,
    description: `Sitio web de hasta 5 páginas en ${plazoSitio}, con textos y dominio .cl. ${sitio} IVA incl. o ${cuotas}.`,
    h1: 'Sitio web para tu pyme, terminado en 5 días hábiles',
    featured: 'sitio',
    plan: 'sitio',
    waMensaje: 'Hola, vi Pagelab y quiero un sitio web para mi negocio. ¿Me ayudan a empezar?',
  },
  precios: {
    title: `¿Cuánto cuesta una página web en Chile? Precios 2026 | Pagelab`,
    description: `Precios de páginas web en Chile: hacerla tú, freelancer, agencia o Pagelab. Landing ${landing} y sitio web ${sitio}, IVA incl. y sin mensualidades.`,
    h1: '¿Cuánto cuesta una página web en Chile?',
    layout: 'precios',
    featured: 'landing',
    plan: 'landing',
    waMensaje: 'Hola, vi los precios de Pagelab y quiero saber qué plan me conviene.',
  },
  portafolio: {
    title: `Portafolio online profesional en ${plazoLanding} | Pagelab`,
    description: `Portafolio online para profesionales independientes, listo en ${plazoLanding}. Muestra tu trabajo con dominio .cl propio. Desde ${landing} IVA incl.`,
    h1: 'Tu portafolio online profesional, terminado en 72 horas',
    featured: 'landing',
    plan: 'landing',
    waMensaje: 'Hola, vi Pagelab y quiero mi portafolio online. ¿Me ayudan a empezar?',
  },
};
