import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useReducedMotionSafe } from '../lib/client';
import './Pasos.css';

// "Así de simple": 4 tarjetas, cada una con una mini-demo animada que se repite
// mientras está en pantalla. En el HTML prerenderizado (y con "reducir
// movimiento") cada demo se muestra en su cuadro final, completa y quieta.

const PASOS = [
  {
    titulo: 'Nos cuentas de tu negocio',
    cuando: '10 minutos',
    checks: ['Preguntas simples, sin tecnicismos', 'Por formulario o WhatsApp'],
    Demo: DemoChat,
  },
  {
    titulo: 'Nosotros la hacemos',
    cuando: 'Dentro de las 72 h',
    checks: ['Textos que venden, escritos por nosotros', 'Botón de WhatsApp y formulario'],
    Demo: DemoArmado,
  },
  {
    titulo: 'La revisas en tu celular',
    cuando: 'A las 72 h',
    checks: ['Te llega un link para verla', '¿Algún cambio? Lo ajustamos'],
    Demo: DemoRevision,
  },
  {
    titulo: 'Sale al aire',
    cuando: 'Apenas la apruebas',
    checks: ['Con tu propia dirección web', 'Y apareces en Google Maps'],
    Demo: DemoAlAire,
  },
];

const PASO_MS = 850;
const RESORTE = { type: 'spring', stiffness: 420, damping: 30 };

// Cuadro actual de una demo de `total` cuadros. Parte en el último (completo)
// para que el HTML del servidor y la primera pasada del navegador coincidan.
function useCuadro(total, ref) {
  const reduce = useReducedMotionSafe();
  const enVista = useInView(ref, { amount: 0.5 });
  const [f, setF] = useState(total - 1);
  useEffect(() => {
    if (reduce || !enVista) return;
    setF(0);
    const id = setInterval(() => setF((x) => (x + 1) % total), PASO_MS);
    return () => clearInterval(id);
  }, [reduce, enVista, total]);
  return f;
}

// Aparece (con un pequeño salto) cuando `on` es verdadero
function Aparece({ on, className, children, desde = 8, style }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={false}
      animate={{ opacity: on ? 1 : 0, y: on ? 0 : desde, scale: on ? 1 : 0.96 }}
      transition={RESORTE}
    >
      {children}
    </motion.div>
  );
}

// ── 1. Chat: respondes unas preguntas por WhatsApp ─────────────────────────
function DemoChat() {
  const ref = useRef(null);
  const f = useCuadro(11, ref);
  return (
    <div className="pd pd-chat" ref={ref} aria-hidden="true">
      <div className="pd-chat-top"><i /> Pagelab</div>
      <div className="pd-chat-body">
        <Aparece on={f >= 1} className="pd-msg in">¿A qué se dedica tu negocio?</Aparece>
        <Aparece on={f >= 3} className="pd-msg out">Pastelería en Ñuñoa 🎂</Aparece>
        <Aparece on={f >= 4} className="pd-msg in">¿Qué quieres que hagan tus clientes?</Aparece>
        <Aparece on={f >= 6} className="pd-msg out">Que me escriban para encargar</Aparece>
        <Aparece on={f === 2 || f === 5} className="pd-typing"><i /><i /><i /></Aparece>
      </div>
    </div>
  );
}

// ── 2. Navegador: la página se arma sola, bloque por bloque ────────────────
function DemoArmado() {
  const ref = useRef(null);
  const f = useCuadro(10, ref);
  return (
    <div className="pd pd-browser" ref={ref} aria-hidden="true">
      <div className="pd-bar"><i /><i /><i /></div>
      <div className="pd-page">
        <Aparece on={f >= 1} className="pd-nav"><b /><span /><span /><span /></Aparece>
        <div className="pd-hero">
          <div className="pd-hero-txt">
            <Aparece on={f >= 2} className="pd-line w90" />
            <Aparece on={f >= 2} className="pd-line w60" />
            <Aparece on={f >= 3} className="pd-btn">Escríbenos</Aparece>
          </div>
          <Aparece on={f >= 4} className="pd-img" />
        </div>
        <div className="pd-cards">
          {[0, 1, 2].map((i) => <Aparece key={i} on={f >= 5 + (i > 0 ? 1 : 0)} className="pd-mini" />)}
        </div>
        <Aparece on={f >= 7} className="pd-done" desde={-6}>✓ Lista</Aparece>
      </div>
    </div>
  );
}

// ── 3. Celular: pides un cambio y queda ajustado ───────────────────────────
function DemoRevision() {
  const ref = useRef(null);
  const f = useCuadro(9, ref);
  const cambiado = f >= 4;
  return (
    <div className="pd pd-review" ref={ref} aria-hidden="true">
      <div className="pd-phone">
        <div className="pd-phone-notch" />
        <div className="pd-line w80 dark" />
        <div className="pd-line w55" />
        <motion.div
          className="pd-btn sm"
          initial={false}
          animate={{ backgroundColor: cambiado ? '#25B05F' : '#121212', scale: f === 4 ? 1.08 : 1 }}
          transition={RESORTE}
        >
          {cambiado ? 'Encarga aquí' : 'Contáctanos'}
        </motion.div>
        <div className="pd-img sm" />
      </div>
      <Aparece on={f >= 1 && f < 6} className="pd-note" desde={6}>¿Y si el botón dice "Encarga aquí"?</Aparece>
      <Aparece on={f >= 5} className="pd-ok" desde={6}>✓ Ajustado</Aparece>
    </div>
  );
}

// ── 4. Al aire: tu dominio, candado, en línea y en Google Maps ─────────────
const DOMINIO = 'tunegocio.cl';
const TIPEO = [0, 2, 6, 9, DOMINIO.length];
function DemoAlAire() {
  const ref = useRef(null);
  const f = useCuadro(10, ref);
  const n = f < TIPEO.length ? TIPEO[f] : DOMINIO.length;
  const listo = f >= 5;
  return (
    <div className="pd pd-live" ref={ref} aria-hidden="true">
      <div className="pd-url">
        <motion.svg viewBox="0 0 16 16" width="11" height="11" initial={false} animate={{ opacity: listo ? 1 : 0.25 }}>
          <path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v7h-9z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </motion.svg>
        <span>{DOMINIO.slice(0, n)}</span>
        {!listo && <i className="pd-caret" />}
      </div>
      <Aparece on={listo} className="pd-online"><i /> En línea</Aparece>
      <Aparece on={f >= 6} className="pd-map">
        <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="#EA4335" /><circle cx="12" cy="10" r="2.6" fill="#fff" /></svg>
        <span><b>Tu Negocio</b><small>Abierto ahora · Ñuñoa</small></span>
      </Aparece>
    </div>
  );
}

const Check = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function Pasos() {
  return (
    <ol className="pasos">
      {PASOS.map(({ titulo, cuando, checks, Demo }, i) => (
        <motion.li
          key={titulo}
          className="paso"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <Demo />
          <div className="paso-info">
            <div className="paso-meta"><span className="paso-n">{i + 1}</span><span className="paso-cuando">{cuando}</span></div>
            <h3 className="paso-titulo">{titulo}</h3>
            <ul className="paso-checks">
              {checks.map((c) => <li key={c}><Check />{c}</li>)}
            </ul>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
