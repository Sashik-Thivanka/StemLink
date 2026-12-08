import type { Connect } from 'vite';
import { defineConfig } from 'vite';
import { stemlinkServiceWorker } from './service-worker-plugin.ts';

/**
 * Project-site base. Must match `start_url` and `scope` in
 * `public/manifest.webmanifest`. The build fails if they drift.
 */
const base = '/StemLink/';

/** GitHub project Pages redirects /StemLink to /StemLink/. Preview and dev do too. */
function redirectUnslashedBase(): Connect.NextHandleFunction {
  const bare = base.slice(0, -1);
  return (req, res, next) => {
    const url = req.url ?? '';
    const path = url.split('?')[0] ?? '';
    if (path !== bare) {
      next();
      return;
    }
    const query = url.includes('?') ? url.slice(url.indexOf('?')) : '';
    res.statusCode = 302;
    res.setHeader('Location', `${base}${query}`);
    res.end();
  };
}

export default defineConfig({
  base,
  build: {
    minify: 'esbuild',
    cssMinify: 'esbuild',
  },
  plugins: [
    stemlinkServiceWorker(),
    {
      name: 'stemlink-base-slash',
      configureServer(server) {
        server.middlewares.use(redirectUnslashedBase());
      },
      configurePreviewServer(server) {
        return () => {
          // Prepend so this runs before the static server answers /StemLink with 404.
          server.middlewares.stack.unshift({ route: '', handle: redirectUnslashedBase() });
        };
      },
    },
  ],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
});
