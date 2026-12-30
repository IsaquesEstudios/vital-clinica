import { readFileSync } from "node:fs";
import { expect, test } from "bun:test";
import content from "../src/data/vital-content.json";
import { postagens } from "../vite.config";

const xml = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
// Montar o site no computador acrescenta as postagens do painel ao arquivo: aqui valem só as páginas fixas.
const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]!).filter((l) => !postagens.some((s) => l.endsWith(`/noticias/${s}/`)));
const base = "https://clinicavitalcor.com.br";

test("sitemap lists every public page once, only on the official domain", () => {
  const expected = [
    "/",
    "/a-clinica/",
    "/contato/",
    "/exames/",
    "/noticias/",
    "/politica-de-privacidade/",
    "/termos-de-uso/",
    ...content.services.map((service) => `/${service.slug}/`),
    ...content.articles.map((article) => `/noticias/${article.slug}/`),
  ].map((path) => `${base}${path}`);
  expect(locs).toHaveLength(expected.length);
  expect(new Set(locs)).toEqual(new Set(expected));
});

test("sitemap leaves out the /equipe redirect and any lovable.app address", () => {
  expect(locs).not.toContain(`${base}/equipe/`);
  expect(xml.includes("lovable.app")).toBe(false);
});
