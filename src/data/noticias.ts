import content from "./vital-content.json";

type Noticia = (typeof content.articles)[number] & { updated?: string };

/** Um arquivo em src/data/postagens. O painel grava, e a notícia entra sozinha na lista e no mapa do site. */
const postagens = Object.values(import.meta.glob<Noticia>("./postagens/*.json", { eager: true, import: "default" }));

/** Da mais antiga para a mais nova, como no arquivo original. */
export const noticias: Noticia[] = [
  ...content.articles,
  ...postagens.sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug)),
];
