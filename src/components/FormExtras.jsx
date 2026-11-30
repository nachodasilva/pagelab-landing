import { attributionFields } from '../lib/attribution';
import { getPlan } from '../config';
import { useHydrated } from '../lib/client';
import './components.css';

// Honeypot + origen de campaña. Va dentro de todos los formularios.
// El origen se lee del navegador, así que se agrega recién al cargar (el HTML
// prerenderizado no lo conoce).
export function FormExtras() {
  const fields = useHydrated() ? attributionFields() : {};
  return (
    <>
      <input type="hidden" name="_captcha" value="false" />
      <input type="text" name="_honey" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {Object.entries(fields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
    </>
  );
}

export const IconEscudo = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="M9 12l2 2 4-4"/>
  </svg>
);

// Garantía de plazo según el plan. `nota` agrega una línea pequeña debajo.
export function GarantiaPlazo({ plan, nota, className = '' }) {
  const p = getPlan(plan);
  if (!p) return null;
  return (
    <div className={`garantia ${className}`}>
      <IconEscudo />
      <div>
        <strong>{p.garantia}</strong>
        {nota && <span>{nota}</span>}
      </div>
    </div>
  );
}
