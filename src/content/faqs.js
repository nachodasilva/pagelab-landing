// Preguntas frecuentes: se muestran en la landing y alimentan el FAQPage
// (JSON-LD) de la home, así el texto para Google es idéntico al visible.
import {
  PLANES, RAZON_SOCIAL, RUT_EMPRESA, COMUNA, CUOTAS_SIN_INTERES,
  DOMINIO_RENOVACION_APROX, PRECIO_CAMBIOS, formatCLP,
} from '../config';

export const FAQS = [
  { q: '¿Necesito tener textos o fotos?', a: 'No. Respondes unas preguntas simples en 10 minutos, por formulario o por WhatsApp, y nosotros escribimos todos los textos. Si no tienes fotos, usamos imágenes profesionales acordes a tu rubro.' },
  { q: '¿Desde cuándo corren las 72 horas y cuándo queda publicada?', a: `La landing se entrega terminada en 72 horas corridas (fines de semana incluidos) desde que completas el brief; al terminarlo te confirmamos día y hora. El Sitio Pyme, en ${PLANES.sitio.plazo}. Ese día te mandamos tu web en un link para revisarla, y la publicamos apenas la apruebas.` },
  { q: '¿Puedo pedir cambios al diseño?', a: 'Sí. Tienes cambios incluidos (1 ronda en la landing, 2 en el sitio). Y si al verla terminada no es lo que buscabas, la rediseñamos desde cero una vez; si aun así no te convence, te devolvemos el 100%. Solo tienes que pedirlo dentro de los 5 días corridos desde que recibes el link.' },
  { q: '¿Hay mensualidades o costos después?', a: `No. En sitios informativos como los que hacemos, mantener tu web en internet y el candado de seguridad (el que muestra que tu sitio es seguro) no tienen costo mensual. Funciones especiales, como agenda de citas o cotizador, se cotizan aparte. Inscribimos tu dirección .cl a tu nombre y pagamos el primer año; desde el segundo año lo renuevas directo con NIC Chile (aprox. ${formatCLP(DOMINIO_RENOVACION_APROX)} al año). Si ya tienes dominio, lo conectamos sin costo.` },
  { q: '¿Qué pasa si después quiero cambiar algo?', a: `Durante los 30 días siguientes a la publicación hacemos cambios menores sin costo: textos, fotos o datos de contacto. Después, cada ronda de cambios cuesta ${formatCLP(PRECIO_CAMBIOS)}, o puedes optar por una mantención mensual por el mismo valor.` },
  { q: '¿La web me va a traer clientes?', a: 'La web te hace visible y creíble. Para traer más clientes te dejamos listo Google Maps y la publicidad; si quieres, lanzamos tu primera campaña.' },
  { q: '¿La página queda a mi nombre?', a: 'Sí. El dominio se inscribe a tu nombre y, una vez pagado, el sitio es tuyo. Si algún día quieres llevarlo a otro proveedor, te entregamos los archivos sin costo.' },
  { q: '¿Quién está detrás de Pagelab?', a: `Pagelab es un servicio de ${RAZON_SOCIAL}${RUT_EMPRESA ? ` (RUT ${RUT_EMPRESA})` : ''}, agencia de marketing digital en ${COMUNA.split(',')[0]}. Pagas por Mercado Pago, te emitimos boleta o factura y tu web tiene garantía: si no está terminada en la fecha comprometida, te devolvemos el 100%.` },
  { q: '¿Puedo pagar en cuotas?', a: `Sí. Con tarjeta de crédito, hasta ${CUOTAS_SIN_INTERES} cuotas sin interés. También con débito o saldo de Mercado Pago.` },
];

// /precios: preguntas de costos (también van al FAQPage de esa página)
const porPregunta = (q) => FAQS.find((f) => f.q === q);
export const FAQS_COSTOS = [
  { q: '¿El precio incluye IVA?', a: 'Sí. Todos los precios incluyen IVA y te emitimos boleta o factura.' },
  porPregunta('¿Hay mensualidades o costos después?'),
  porPregunta('¿Puedo pagar en cuotas?'),
  { q: '¿Por qué Pagelab cuesta menos que una agencia?', a: 'Porque trabajamos con un proceso fijo: un brief guiado de 10 minutos, estructuras probadas y plazos cortos. No hay reuniones largas ni cotizaciones a medida, y ese ahorro se refleja en el precio.' },
  { q: '¿Qué no está incluido en el precio?', a: 'Tienda online, agenda de citas, áreas con clave, panel para editar la web por tu cuenta, logo, fotos profesionales, correos con tu dominio y campañas de publicidad. Si necesitas alguna de estas cosas, te la cotizamos aparte.' },
  porPregunta('¿Qué pasa si después quiero cambiar algo?'),
].filter(Boolean);
