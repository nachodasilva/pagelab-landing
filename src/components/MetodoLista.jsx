import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from 'motion/react';
import { useIsoLayoutEffect, useReducedMotionSafe } from '../lib/client';
import './MetodoLista.css';

// Diagrama de flujo en dos carriles: lo que haces tú (arriba) y lo que hacemos
// nosotros (abajo). Los conectores se dibujan con el scroll y hay un bucle de
// "cambios" entre la revisión (T) y el armado (S).
// quien: 'tu' | 'nos'
const PASOS = [
  { l: 'L', palabra: 'Lo cuentas', quien: 'tu', cuando: '10 minutos', d: 'Respondes un brief guiado con preguntas simples: por escrito, por WhatsApp o en una llamada.' },
  { l: 'I', palabra: 'Interpretamos', quien: 'nos', cuando: 'Dentro de las 72 h', d: 'Convertimos tus respuestas en textos que venden.' },
  { l: 'S', palabra: 'Sitio armado', quien: 'nos', cuando: 'Dentro de las 72 h', d: 'Diseño, imágenes, botón de WhatsApp y formulario funcionando.' },
  { l: 'T', palabra: 'Tú la revisas', quien: 'tu', cuando: 'A las 72 h', d: 'Te llega un link para verla en tu celular y nos dices qué te parece.' },
  { l: 'A', palabra: 'Al aire', quien: 'nos', cuando: 'Apenas la apruebas', d: 'La publicamos con tu dominio y en Google Maps.' },
];
const ULTIMO = PASOS.length - 1;
const LOOP_LABEL = '¿Algún cambio? Lo ajustamos';
const EASE = [0.22, 1, 0.36, 1];

// Puntos de anclaje de una caja { x, y, w, h }
const pt = {
  top: (r, f = 0.5) => ({ x: r.x + r.w * f, y: r.y }),
  bottom: (r, f = 0.5) => ({ x: r.x + r.w * f, y: r.y + r.h }),
  left: (r) => ({ x: r.x, y: r.y + r.h / 2 }),
  right: (r) => ({ x: r.x + r.w, y: r.y + r.h / 2 }),
};

// Codo redondeado: va de a hasta la esquina c y gira hacia b
function codo(a, c, b, radio = 28) {
  const d1 = Math.hypot(c.x - a.x, c.y - a.y);
  const d2 = Math.hypot(b.x - c.x, b.y - c.y);
  const r = Math.min(radio, d1 / 2, d2 / 2);
  const p1 = { x: c.x + ((a.x - c.x) / (d1 || 1)) * r, y: c.y + ((a.y - c.y) / (d1 || 1)) * r };
  const p2 = { x: c.x + ((b.x - c.x) / (d2 || 1)) * r, y: c.y + ((b.y - c.y) / (d2 || 1)) * r };
  return {
    d: `M${a.x},${a.y} L${p1.x},${p1.y} Q${c.x},${c.y} ${p2.x},${p2.y} L${b.x},${b.y}`,
    mid: { x: c.x, y: c.y },
  };
}
const recta = (a, b) => ({ d: `M${a.x},${a.y} L${b.x},${b.y}`, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } });
// Curva en S vertical (móvil)
const ese = (a, b) => {
  const k = (b.y - a.y) / 2;
  return { d: `M${a.x},${a.y} C${a.x},${a.y + k} ${b.x},${b.y - k} ${b.x},${b.y}`, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } };
};

function trazar(R, horizontal) {
  const [L, I, S, T, A] = R;
  if (horizontal) {
    const main = [
      codo(pt.bottom(L), { x: L.x + L.w / 2, y: I.y + I.h / 2 }, pt.left(I)),
      recta(pt.right(I), pt.left(S)),
      codo(pt.top(S), { x: S.x + S.w / 2, y: T.y + T.h / 2 }, pt.left(T)),
      codo(pt.right(T), { x: A.x + A.w / 2, y: T.y + T.h / 2 }, pt.top(A)),
    ];
    const loopEsq = { x: T.x + T.w / 2, y: S.y + S.h / 2 };
    const loop = codo(pt.bottom(T), loopEsq, pt.right(S));
    // Etiqueta sobre el tramo vertical del bucle
    loop.label = { x: loopEsq.x, y: (T.y + T.h + loopEsq.y) / 2 };
    return { main, loop };
  }
  const main = [ese(pt.bottom(L), pt.top(I)), ese(pt.bottom(I), pt.top(S)), ese(pt.bottom(S), pt.top(T)), ese(pt.bottom(T), pt.top(A))];
  // Bucle: sale por la derecha de T y sube hasta el borde inferior derecho de S
  const a = pt.right(T);
  const b = pt.bottom(S, 0.88);
  const esq = { x: Math.max(b.x, a.x + 28), y: a.y };
  const loop = codo(a, esq, { x: esq.x, y: b.y });
  loop.label = { x: esq.x, y: (a.y + b.y) / 2 };
  return { main, loop };
}

function Conector({ d, progreso, dashed }) {
  return (
    <>
      <path d={d} className="ml-path-bg" />
      <motion.path d={d} className={`ml-path${dashed ? ' dashed' : ''}`} style={{ pathLength: progreso }} />
    </>
  );
}

export default function MetodoLista() {
  const reduce = useReducedMotionSafe();
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const [geo, setGeo] = useState(null);
  const [activos, setActivos] = useState(reduce ? PASOS.length : 1);

  // Mide las tarjetas (offsetLeft/Top ignoran los transforms de la animación)
  useIsoLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const medir = () => {
      const R = cardRefs.current.map((n) => {
        let x = 0, y = 0;
        for (let el = n; el && el !== track; el = el.offsetParent) { x += el.offsetLeft; y += el.offsetTop; }
        return { x, y, w: n.offsetWidth, h: n.offsetHeight };
      });
      const horizontal = R[1].x > R[0].x + R[0].w / 2;
      setGeo({ w: track.offsetWidth, h: track.offsetHeight, horizontal, ...trazar(R, horizontal) });
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  // 0 → 4: cada unidad dibuja un conector y enciende el paso siguiente
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 80%', 'end 92%'] });
  const suave = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.4 });
  const n = useTransform(suave, (v) => (reduce ? ULTIMO : v * ULTIMO));
  const c0 = useTransform(n, (v) => Math.min(Math.max(v - 0, 0), 1));
  const c1 = useTransform(n, (v) => Math.min(Math.max(v - 1, 0), 1));
  const c2 = useTransform(n, (v) => Math.min(Math.max(v - 2, 0), 1));
  const c3 = useTransform(n, (v) => Math.min(Math.max(v - 3, 0), 1));
  const cLoop = useTransform(n, (v) => Math.min(Math.max((v - 3) * 1.6, 0), 1));
  const progresos = [c0, c1, c2, c3];

  // Con "reducir movimiento" se muestra todo encendido, sin animar
  useEffect(() => { if (reduce) setActivos(PASOS.length); }, [reduce]);

  useMotionValueEvent(n, 'change', (v) => {
    if (reduce) return;
    const k = Math.min(PASOS.length, 1 + Math.floor(v + 0.04));
    setActivos((prev) => (prev === k ? prev : k));
  });

  const todo = activos === PASOS.length;
  const loopOn = activos >= 4;
  const recorrido = geo ? geo.main.map((s) => s.d).join(' ') : '';

  return (
    <div className="ml">
      <div className={`ml-flow${geo?.horizontal ? ' is-h' : ''}`} ref={trackRef}>
        {/* Carriles (solo escritorio) */}
        <div className="ml-lane tu" aria-hidden="true"><span>Tú</span></div>
        <div className="ml-lane nos" aria-hidden="true"><span>Nosotros</span></div>

        {geo && (
          <svg className="ml-svg" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true">
            {geo.main.map((s, i) => <Conector key={i} d={s.d} progreso={reduce ? 1 : progresos[i]} />)}
            <Conector d={geo.loop.d} progreso={reduce ? 1 : cLoop} dashed />
            {todo && !reduce && (
              <circle r="5" className="ml-runner">
                <animateMotion dur="5s" repeatCount="indefinite" path={recorrido} />
              </circle>
            )}
          </svg>
        )}

        {geo && (
          <motion.div
            className="ml-loop-label"
            style={{ left: geo.loop.label.x, top: geo.loop.label.y }}
            initial={false}
            animate={{ opacity: loopOn ? 1 : 0, scale: loopOn ? 1 : 0.8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          >
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.46-3.54M13 2.5v3h-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {LOOP_LABEL}
          </motion.div>
        )}

        <ol className="ml-steps">
          {PASOS.map((p, i) => {
            const on = i < activos;
            return (
              <li key={p.l} className={`ml-cell ${p.quien}`} style={{ '--col': i + 2 }}>
                <motion.div
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className={`ml-card${on ? ' on' : ''}`}
                  initial={false}
                  animate={reduce ? undefined : { opacity: on ? 1 : 0.4, scale: on ? 1 : 0.95 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                >
                  <div className="ml-head">
                    <motion.div
                      className="ml-badge"
                      animate={reduce || !on ? undefined : { rotate: [0, -8, 6, 0] }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    >
                      {p.l}
                    </motion.div>
                    <div className="ml-meta">
                      <span className="ml-who">{p.quien === 'tu' ? 'Tú' : 'Nosotros'}</span>
                      <span className="ml-when">{p.cuando}</span>
                    </div>
                  </div>
                  <h3 className="ml-title"><span className="ml-initial">{p.l}</span>{p.palabra.slice(1)}</h3>
                  <p className="ml-desc">{p.d}</p>
                  {i === 3 && <div className="ml-loop-inline">↺ {LOOP_LABEL}</div>}
                  {i === ULTIMO && (
                    <motion.div
                      className="ml-live"
                      initial={false}
                      animate={{ opacity: todo ? 1 : 0, y: todo ? 0 : 6 }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      <i /> Tu web en línea
                    </motion.div>
                  )}
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>

      <motion.p
        className="ml-note"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={todo ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <strong>Si la apruebas a la primera, tu web puede estar en línea en 72 horas.</strong> Desde ahí, el ritmo lo pones tú.
      </motion.p>
    </div>
  );
}
