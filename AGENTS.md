# Project rules

- Keep roster regression tests in `tests/`, outside `src/routes/`, so test files cannot become application routes.
- Enumerate public static routes and every local service/article URL in Vite's native TanStack prerender configuration, with discovery and crawling disabled and a bounded page count, so CyberPanel can serve `dist/client` without an SSR process or accidentally capturing private/preview routes.
- Run the static prerender only when `STATIC_SITE=1` (`npm run build:static`) and keep the Cloudflare plugin for every other build, because the prerenderer needs the Node server output that the Cloudflare plugin replaces.
- Initialize Google Tag Manager once in the root head and let its container own GA4 and history navigation tracking; a parallel gtag configuration or manual page views can double-count visits.
- Route WhatsApp links and contact actions (ActionButton targeting /contato) through WhatsAppLink, which shows its notice dialog first and queues one whatsapp_click event only on confirmation, with placement, pathname and the base URL (never the prefilled message); GTM owns delivery to GA4. Build messages in src/lib/whatsapp.ts. Use the vendor Button's unchanged classes for native anchors because it has no anchor variant.
