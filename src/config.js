// ─── Configuración central de Pagelab ────────────────────────────────────────
// Única fuente de verdad para contacto, empresa, precios, pagos y cifras.

// ── Contacto ────────────────────────────────────────────────────────────────
export const WHATSAPP_NUMBER = '56958465519';
export const WHATSAPP_DISPLAY = '+56 9 5846 5519';
export const CONTACT_EMAIL = 'hola@pagelab.cl';

// ── Empresa ─────────────────────────────────────────────────────────────────
export const RAZON_SOCIAL = 'Nitro Group SpA';
// RUT de la empresa. Vacío = no se muestra en el footer.
export const RUT_EMPRESA = '77.476.895-5';
export const COMUNA = 'Providencia, Santiago';

// Perfiles públicos de Pagelab (van en "sameAs" del JSON-LD). Agrega aquí las
// URLs completas, una por línea, por ejemplo:
//   'https://www.instagram.com/pagelab.cl',
//   'https://www.linkedin.com/company/pagelab',
//   'https://maps.google.com/?cid=...',  (Perfil de Empresa en Google)
export const PERFILES_SOCIALES = [
  'https://www.instagram.com/pagelab_cl',
  'https://www.google.com/search?kgmid=/g/11z_fdk4dl', // Perfil de Empresa en Google
];

// ── Formularios (FormSubmit) ────────────────────────────────────────────────
// Alias aleatorio de FormSubmit: no expone el email personal en el código.
export const FORMSUBMIT_ENDPOINT = '8a1e6524a53cc215057870849ee91905';
export const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${FORMSUBMIT_ENDPOINT}`;
export const FORMSUBMIT_POST_URL = `https://formsubmit.co/${FORMSUBMIT_ENDPOINT}`;

// ── Pagos (Mercado Pago) ────────────────────────────────────────────────────
// Links de pago con 3 cuotas sin interés habilitadas.
export const MP_LINK_LANDING = 'https://mpago.li/2YjR7CK';
export const MP_LINK_SITIO = 'https://mpago.li/2gB57xw';

// Cuotas sin interés con tarjeta de crédito (se configuran en Mercado Pago).
export const CUOTAS_SIN_INTERES = 3;

// ── Formato ─────────────────────────────────────────────────────────────────
// $199.990 (sin depender del locale del navegador ni de Node)
export const formatCLP = (n) => `$${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;

// Valor de cada cuota, redondeado hacia abajo
export const valorCuota = (precio) => Math.floor(precio / CUOTAS_SIN_INTERES);

// ── Precios y planes ────────────────────────────────────────────────────────
export const PRECIO_LANDING = 199990;
export const PRECIO_SITIO = 399990;

// Renovación del dominio .cl desde el 2º año (la paga el cliente a NIC Chile).
export const DOMINIO_RENOVACION_APROX = 10000;

// Después de los 30 días de cambios menores: cada ronda de cambios, o la
// mantención mensual, tiene este valor (IVA incluido).
export const PRECIO_CAMBIOS = 29990;

// Features de cada plan. Son productos distintos: cada uno lista todo lo suyo,
// en el mismo orden, para que las tarjetas se puedan comparar fila a fila.
const ITEMS_COMUNES = [
  'Textos escritos por nosotros',
  'Botón de WhatsApp y formulario',
  'Tu negocio en Google Maps',
  'Preparada para aparecer en Google',
  'Lista para medir visitas y hacer publicidad',
];
const ITEMS_PROPIEDAD = [
  'Tu dirección .cl a tu nombre (1er año pagado)',
  'Sin mensualidades: alojamiento y seguridad incluidos',
  'El sitio es tuyo',
];
const ITEMS_PYME = [
  '1 página, hasta 6 secciones',
  ...ITEMS_COMUNES,
  '1 ronda de cambios + 30 días de cambios menores',
  ...ITEMS_PROPIEDAD,
];
const ITEMS_SITIO = [
  'Hasta 5 páginas',
  ...ITEMS_COMUNES,
  '2 rondas de cambios + 30 días de cambios menores',
  ...ITEMS_PROPIEDAD,
];

export const PLANES = {
  landing: {
    id: 'landing',
    nombre: 'Web Pyme 72h',
    precio: PRECIO_LANDING,
    plazo: '72 horas',
    mpLink: MP_LINK_LANDING,
    etiqueta: 'Más elegido',
    subtitulo: 'Para pymes de servicios que necesitan verse profesionales y recibir consultas.',
    listo: 'Terminada en 72 horas desde que completas tu brief',
    garantia: 'Tu web terminada en 72 horas o te devolvemos el 100%',
    garantiaTarjeta: 'Terminada en 72 horas o te devolvemos el 100%',
    items: ITEMS_PYME,
  },
  sitio: {
    id: 'sitio',
    nombre: 'Sitio Pyme',
    precio: PRECIO_SITIO,
    plazo: '5 días hábiles',
    mpLink: MP_LINK_SITIO,
    etiqueta: null,
    subtitulo: 'Para negocios con varios servicios que explicar.',
    listo: 'Terminado en 5 días hábiles desde que completas tu brief',
    garantia: 'Tu sitio terminado en 5 días hábiles o te devolvemos el 100%',
    garantiaTarjeta: 'Terminado en 5 días hábiles o te devolvemos el 100%',
    items: ITEMS_SITIO,
  },
};

export const getPlan = (id) => PLANES[id] ?? null;

// Se muestra en /gracias y /brief-recibido
export const AVISO_FECHA_ENTREGA = 'Al completar tu brief te confirmamos por escrito el día y la hora en que te llega tu web terminada en un link.';

// Línea de cuotas: "3 cuotas sin interés de $66.663"
export const textoCuotas = (precio) => `${CUOTAS_SIN_INTERES} cuotas sin interés de ${formatCLP(valorCuota(precio))}`;

// ── Google Ads (preparado, desactivado) ─────────────────────────────────────
// Las conversiones se importan desde GA4, así que esto queda vacío.
// Solo si algún día instalas la etiqueta de Google Ads (AW-…), agrega aquí
// el send_to de cada evento, ej: { purchase: 'AW-123456789/AbCdEf' }.
// track() las enviará sin tocar los componentes.
export const GOOGLE_ADS_CONVERSIONS = {};
