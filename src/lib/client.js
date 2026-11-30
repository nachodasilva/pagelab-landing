import { useEffect, useLayoutEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

// Utilidades para que el HTML prerenderizado y el primer render del navegador
// coincidan: lo que depende del navegador se aplica recién después de montar.

// useLayoutEffect solo existe en el navegador (en el prerender usa useEffect)
export const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function useHydrated() {
  const [listo, setListo] = useState(false);
  useEffect(() => setListo(true), []);
  return listo;
}

// "Reducir movimiento" del sistema, aplicado después de montar
export function useReducedMotionSafe() {
  const reduce = useReducedMotion();
  return useHydrated() && !!reduce;
}
