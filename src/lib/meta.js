import { useEffect } from 'react';

// Título y meta description al navegar dentro de la app. El HTML de cada
// página pública ya viene con su head completo (ver src/seo.js).
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
