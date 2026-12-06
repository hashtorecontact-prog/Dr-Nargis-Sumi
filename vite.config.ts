import fs from 'fs';
import path from 'path';
import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import {
  INDEXABLE_VIEWS,
  ROUTE_PATHS,
  ROUTE_SEO,
  getCanonicalUrl,
  buildRouteSchemas,
} from './seo';
import { SERVICE_PILLARS, ServiceSlugView } from './serviceDetails';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function staticSeoRoutesPlugin(): Plugin {
  return {
    name: 'static-seo-routes',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const template = fs.readFileSync(indexHtmlPath, 'utf-8');

      for (const view of INDEXABLE_VIEWS) {
        if (view === 'home') continue;

        const seo = ROUTE_SEO[view];
        const canonical = getCanonicalUrl(view);
        const title = escapeHtmlAttr(seo.title.en);
        const description = escapeHtmlAttr(seo.description.en);
        const keywords = escapeHtmlAttr(seo.keywords);

        let faqs: { question: string; answer: string }[] | undefined;
        if (
          view === 'services-gynecology' ||
          view === 'services-obstetrics' ||
          view === 'services-laparoscopy'
        ) {
          faqs = SERVICE_PILLARS.en[view as ServiceSlugView].faqs;
        }

        const routeSchemaScript = `<script id="route-jsonld" type="application/ld+json">${JSON.stringify(
          buildRouteSchemas(view, 'en', faqs)
        )}</script>`;

        let html = template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*">/,
            `<meta name="description" content="${description}">`
          )
          .replace(
            /<meta\s+name="keywords"\s+content="[^"]*">/,
            `<meta name="keywords" content="${keywords}">`
          )
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*">/,
            `<link rel="canonical" href="${canonical}">`
          )
          .replace(
            /<meta\s+property="og:type"\s+content="[^"]*">/,
            `<meta property="og:type" content="${seo.ogType}">`
          )
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*">/,
            `<meta property="og:url" content="${canonical}">`
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*">/,
            `<meta property="og:title" content="${title}">`
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*">/,
            `<meta property="og:description" content="${description}">`
          )
          .replace(
            /<meta\s+name="twitter:url"\s+content="[^"]*">/,
            `<meta name="twitter:url" content="${canonical}">`
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*">/,
            `<meta name="twitter:title" content="${title}">`
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*">/,
            `<meta name="twitter:description" content="${description}">`
          )
          .replace('</head>', `    ${routeSchemaScript}\n</head>`);

        const routeSegments = ROUTE_PATHS[view].replace(/^\/+/, '');
        const targetDir = path.join(distDir, routeSegments);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    base: '/',
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react(), staticSeoRoutesPlugin()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
