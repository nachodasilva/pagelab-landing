import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En desarrollo, el bloque <!--seo:start-->…<!--seo:end--> de index.html se
// llena con el head de la home. En el build lo escribe scripts/prerender.mjs
// para cada página (ver src/seo.js).
const devHead = {
  name: 'dev-head',
  apply: 'serve',
  async transformIndexHtml(html, { server }) {
    const { headFor } = await server.ssrLoadModule('/src/seo.js')
    return html.replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, `<!--seo:start-->\n    ${headFor('/')}\n    <!--seo:end-->`)
  },
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), devHead],
  base: '/',
  build: isSsrBuild
    ? { rollupOptions: { output: { entryFileNames: '[name].mjs' } } }
    : {},
  // El prerender empaqueta todo en un solo archivo (sin depender de cómo
  // exporta cada librería para Node)
  ssr: { noExternal: true },
}))
