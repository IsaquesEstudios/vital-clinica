# Project rules

- Keep roster regression tests in `tests/`, outside `src/routes/`, so test files cannot become application routes.
- Enumerate public static routes and every local service/article URL in Vite's native TanStack prerender configuration, with discovery and crawling disabled and a bounded page count, so CyberPanel can serve `dist/client` without an SSR process or accidentally capturing private/preview routes.
- Run the static prerender only when `STATIC_SITE=1` (`npm run build:static`) and keep the Cloudflare plugin for every other build, because the prerenderer needs the Node server output that the Cloudflare plugin replaces.
- Initialize Google Tag Manager once in the root head and let its container own GA4 and history navigation tracking; a parallel gtag configuration or manual page views can double-count visits.
