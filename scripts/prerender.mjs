// Prerender estático: después de `vite build`, escribe el HTML completo (texto
// visible + head + JSON-LD) de cada página pública, para que Google y los bots
// de IA lean el sitio sin ejecutar JavaScript.
//
// GitHub Pages sirve /landing-page desde landing-page.html sin redirigir. Con
// landing-page/index.html redirigiría a /landing-page/ (con barra final), y el
// canonical no calzaría con la URL real.

import { readFile, writeFile, rm, readdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.mjs');

const { render, PRERENDER_ROUTES, headFor, headNoIndex } = await import(pathToFileURL(ssrEntry).href);

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const ROOT_DIV = '<div id="root"></div>';
if (!SEO_BLOCK.test(template) || !template.includes(ROOT_DIV)) {
  throw new Error('dist/index.html no tiene el bloque <!--seo:start--> o el <div id="root">');
}

// Precarga de la fuente principal (Geist latin) para que el texto no salte al cargar
const fuente = (await readdir(path.join(dist, 'assets'))).find((f) => /^geist-latin-wght-normal.*\.woff2$/.test(f));
const preload = fuente ? `\n    <link rel="preload" href="/assets/${fuente}" as="font" type="font/woff2" crossorigin />` : '';

// El CSS del bundle es chico (~8 KB): va dentro del HTML para que el título se
// dibuje sin esperar otra descarga (mejora el LCP en celulares)
const CSS_LINK = /<link rel="stylesheet"[^>]*href="\/assets\/([^"]+\.css)"[^>]*>/;
const cssFile = template.match(CSS_LINK)?.[1];
const cssInline = cssFile ? `<style>${await readFile(path.join(dist, 'assets', cssFile), 'utf8')}</style>` : null;

const page = (head, body = '') => {
  let html = template.replace(SEO_BLOCK, head + preload).replace(ROOT_DIV, `<div id="root">${body}</div>`);
  if (cssInline) html = html.replace(CSS_LINK, () => cssInline);
  return html;
};

const fileFor = (route) => (route === '/' ? 'index.html' : `${route.slice(1)}.html`);

for (const route of PRERENDER_ROUTES) {
  const html = page(headFor(route), render(route));
  await writeFile(path.join(dist, fileFor(route)), html);
  console.log(`  prerender  ${route.padEnd(14)} → dist/${fileFor(route)}  (${(html.length / 1024).toFixed(0)} KB)`);
}

// /pagar, /gracias, /brief, /brief-recibido (y cualquier ruta desconocida):
// GitHub Pages responde con 404.html, que carga la app y dibuja la ruta.
await writeFile(path.join(dist, '404.html'), page(headNoIndex()));
console.log('  prerender  404.html (rutas no prerenderizadas, noindex)');

// Sitemap con la fecha del build (= fecha de publicación), hora de Chile
const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago' }).format(new Date());
const SITE = 'https://pagelab.cl';
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PRERENDER_ROUTES.map((r) => `  <url>
    <loc>${r === '/' ? `${SITE}/` : `${SITE}${r}`}</loc>
    <lastmod>${hoy}</lastmod>
  </url>`).join('\n')}
</urlset>
`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);
console.log(`  sitemap    dist/sitemap.xml (lastmod ${hoy})`);

await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
