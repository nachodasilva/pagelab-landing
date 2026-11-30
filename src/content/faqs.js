// Preguntas frecuentes: se muestran en la landing y alimentan el FAQPage
// (JSON-LD) de la home, así el texto para Google es idéntico al visible.
import {
  PLANES, RAZON_SOCIAL, RUT_EMPRESA, COMUNA, CUOTAS_SIN_INTERES,
  DOMINIO_RENOVACION_APROX, PRECIO_CAMBIOS, formatCLP,
} from '../config';

export const FAQS = [
  { q: '¿Cómo sé que no van a desaparecer con mi plata?', a: `Pagelab es un servicio de ${RAZON_SOCIAL}${RUT_EMPRESA ? ` (RUT ${RUT_EMPRESA})` : ''}, agencia de marketing digital en ${COMUNA.split(',')[0]}. Pagas por Mercado Pago, emitimos boleta o factura y, si no te mostramos tu web terminada en la fecha comprometida, te devolvemos el 100%.` },
  { q: 'No tengo textos ni fotos, ¿igual se puede?', a: 'Sí, para eso existe el brief. Respondes preguntas simples en 10 minutos (por escrito, por WhatsApp o en una llamada de 15 minutos) y nosotros escribimos todos los textos. Si no tienes fotos, usamos imágenes profesionales acordes a tu rubro.' },
  { q: '¿Desde cuándo corren las 72 horas y cuándo queda publicada?', a: `La landing se entrega terminada en 72 horas corridas (fines de semana incluidos) desde que completas el brief; al terminarlo te confirmamos día y hora. El Sitio Pyme, en ${PLANES.sitio.plazo}. Ese día te mandamos tu web en un link para revisarla, y la publicamos apenas la apruebas.` },
  { q: '¿Y si no me gusta el diseño?', a: 'Tienes cambios incluidos (1 ronda en la landing, 2 en el sitio). Si al verla terminada no te convence, la rediseñamos desde cero una vez; si tampoco te gusta, te devolvemos el 100%. Solo tienes que pedirlo dentro de los 5 días corridos desde que recibes el link.' },
  { q: '¿Hay mensualidades o costos después?', a: `No. El hosting y el certificado SSL no tienen costo mensual. Inscribimos tu dominio .cl a tu nombre y pagamos el primer año; desde el segundo año lo renuevas directo con NIC Chile (aprox. ${formatCLP(DOMINIO_RENOVACION_APROX)} al año). Si ya tienes dominio, lo conectamos sin costo.` },
  { q: '¿Qué pasa si después quiero cambiar algo?', a: `Durante los 30 días siguientes a la publicación hacemos cambios menores sin costo: textos, fotos o datos de contacto. Después, cada ronda de cambios cuesta ${formatCLP(PRECIO_CAMBIOS)}, o puedes optar por una mantención mensual por el mismo valor.` },
  { q: '¿La web me va a traer clientes?', a: 'La web te hace visible y creíble. Para traer más clientes te dejamos listo Google Maps y la publicidad; si quieres, lanzamos tu primera campaña.' },
  { q: '¿La página queda a mi nombre?', a: 'Sí. El dominio se inscribe a tu nombre y, una vez pagado, el sitio es tuyo. Si algún día quieres llevarlo a otro proveedor, te entregamos los archivos sin costo.' },
  { q: '¿Puedo pagar en cuotas?', a: `Sí. Con tarjeta de crédito, hasta ${CUOTAS_SIN_INTERES} cuotas sin interés. También con débito o saldo de Mercado Pago.` },
];
