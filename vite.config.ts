import react from '@vitejs/plugin-react';
import { defineConfig, runnerImport, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { HOME, PAGES, SITE } from './src/pages/meta.ts';

const paths = Object.values(PAGES).map((page) => page.path);

/** Escribe los textos de src/pages en cada HTML, para que el buscador los lea sin ejecutar nada. */
const staticPages = (): Plugin => ({
  name: 'paginas',
  transformIndexHtml: {
    order: 'pre',
    async handler(html, { path }) {
      const { module } = await runnerImport<typeof import('./src/pages/render')>(
        new URL('./src/pages/render.tsx', import.meta.url).pathname,
      );
      const page = module.renderPage(path.replace(/index\.html$/, ''));
      if (!page) throw new Error(`Falta ${path} en src/pages/meta.ts`);
      return html.replace('<!--head-->', () => page.head).replace('<!--body-->', () => page.body);
    },
  },
  generateBundle() {
    const urls = [HOME.path, ...paths].map((path) => `  <url><loc>${SITE}${path}</loc></url>`).join('\n');
    this.emitFile({
      type: 'asset', fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    });
  },
});

export default defineConfig({
  build: { rolldownOptions: { input: ['index.html', ...paths.map((path) => `${path.slice(1)}index.html`)] } },
  plugins: [
    react(),
    staticPages(),
    VitePWA({
      registerType: 'autoUpdate',
      // Solo registra el service worker: no recarga la página en mitad de un rezo.
      injectRegister: 'script-defer',
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        globIgnores: ['compartir.png'],
        // Sin la barra final, el servidor lleva a la página; si no, se abriría la aplicación.
        navigateFallbackDenylist: paths.map((path) => new RegExp(`^${path.slice(0, -1)}`)),
      },
      manifest: {
        name: 'Santo Rosario',
        short_name: 'Rosario',
        description: 'Reza el Santo Rosario paso a paso, con los misterios de cada día.',
        lang: 'es',
        display: 'standalone',
        background_color: '#f7f8fb',
        theme_color: '#f7f8fb',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
});
