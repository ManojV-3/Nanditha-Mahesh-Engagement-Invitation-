import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Open Graph / WhatsApp previews need ABSOLUTE image URLs. __SITE_URL__ in index.html is replaced at build time with:
 *   1. VITE_SITE_URL (set this to your final custom domain, e.g. https://nanditha-mahesh.in), or
 *   2. the Vercel production URL, or
 *   3. the Vercel deployment URL.
 * With none of them set (local dev) it becomes empty and relative URLs are used.
 */
function siteUrlPlugin(): Plugin {
  const raw =
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
    '';
  const site = raw.replace(/\/+$/, '');
  return {
    name: 'site-url-html',
    transformIndexHtml: (html) => html.replace(/__SITE_URL__/g, site),
  };
}

export default defineConfig({
  plugins: [react(), siteUrlPlugin()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          motion: ['framer-motion', 'gsap'],
        },
      },
    },
  },
});
