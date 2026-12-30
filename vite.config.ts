import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "path";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { componentTagger } from "lovable-tagger";
import { mockupPreviewPlugin } from "./mockupPreviewPlugin";
import content from "./src/data/vital-content.json";

// Postagens gravadas pelo painel: um arquivo por endereço (ver src/data/noticias.ts).
const POSTAGENS = path.resolve(__dirname, "src/data/postagens");
export const postagens = existsSync(POSTAGENS)
  ? readdirSync(POSTAGENS).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5))
  : [];

/** Acrescenta ao mapa do site as postagens que ainda não estão nele. */
export const comPostagens = (xml: string, slugs: string[]) =>
  slugs.reduce((x, slug) => {
    const linha = `<url><loc>https://clinicavitalcor.com.br/noticias/${slug}/</loc></url>`;
    return x.includes(linha) ? x : x.replace("</urlset>", `  ${linha}\n</urlset>`);
  }, xml);

// Only public, visitor-independent routes belong in this list. Parameterized
// routes need one concrete URL per record; preview routes must never be crawled.
const MAX_PRERENDER_PAGES = 1000;
export const staticPages = [
  "/",
  "/exames",
  "/noticias",
  "/a-clinica",
  "/equipe",
  "/contato",
  "/politica-de-privacidade",
  "/termos-de-uso",
  ...content.services.map((service) => `/${service.slug}`),
  ...content.articles.map((article) => `/noticias/${article.slug}`),
  ...postagens.map((slug) => `/noticias/${slug}`),
].map((routePath) => ({ path: routePath }));

if (staticPages.length > MAX_PRERENDER_PAGES) {
  throw new Error(`Static page count exceeds the ${MAX_PRERENDER_PAGES}-page safety limit.`);
}

export const staticPrerender = {
  enabled: true,
  autoStaticPathsDiscovery: false,
  crawlLinks: false,
  autoSubfolderIndex: true,
  failOnError: true,
  concurrency: 4,
};

export default defineConfig(({ command, mode }) => {
  // STATIC_SITE=1 (npm run build:static) produces plain HTML for the VPS.
  // The prerenderer needs the Node server output, which the Cloudflare plugin
  // replaces, so the two modes are mutually exclusive.
  const isStaticSite = process.env["STATIC_SITE"] === "1";
  // Cloudflare Workers plugin only on build (produces the worker output);
  // the workerd runtime isn't available for the dev server.
  const useCloudflare = command === "build" && !isStaticSite;

  if (command === "build" && postagens.length) {
    const mapa = path.resolve(__dirname, "public/sitemap.xml");
    writeFileSync(mapa, comPostagens(readFileSync(mapa, "utf8"), postagens));
  }

  return {
    server: {
      host: "::",
      port: 8080,
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    plugins: [
      mockupPreviewPlugin({ designSystemPolling: true }),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      ...(useCloudflare ? [cloudflare({ viteEnvironment: { name: "ssr" } })] : []),
      tanstackStart(isStaticSite ? { pages: staticPages, prerender: staticPrerender } : {}),
      viteReact(),
      ...(mode === "development" ? [componentTagger()] : []),
    ],
  };
});
