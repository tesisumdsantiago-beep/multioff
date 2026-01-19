import Parser from "rss-parser";
import { extractOgImage } from "./image-scraper";

const parser = new Parser();


const RSS_SOURCES = [
  { name: "3DJuegos", url: "https://www.3djuegos.com/rss" },
  { name: "MeriStation", url: "https://as.com/rss/meri.xml" },
  { name: "VidaExtra", url: "https://www.vidaextra.com/index.xml" },
  { name: "Nintenderos", url: "https://www.nintenderos.com/feed/" },
  { name: "AnaitGames", url: "https://www.anaitgames.com/feed" },
  { name: "AlfaBeta", url: "https://alfabetajuega.com/feed" },
  { name: "BornToPlay", url: "https://borntoplay.es/feed" },
];

export async function fetchGamingRssNews() {
  const feeds = await Promise.allSettled(
    RSS_SOURCES.map(async (source) => {
      const feed = await parser.parseURL(source.url);

      return Promise.all(
        feed.items.slice(0, 6).map(async (item) => {
          
          let image =
            item.enclosure?.url ||
            item["media:content"]?.url ||
            item["media:thumbnail"]?.url ||
            null;

          
          if (!image && item.link) {
            image = await extractOgImage(item.link);
          }

          return {
            id: `${source.name}-${item.guid || item.link}`,
            title: item.title,
            summary: item.contentSnippet || item.content,
            image,
            publishedAt: item.isoDate || new Date().toISOString(),
            sourceUrl: item.link,
            type: "article",
            source: source.name,
            lang: "es",
          };
        })
      );
    })
  );

  return feeds
    .filter((f) => f.status === "fulfilled")
    .flatMap((f: any) => f.value);
}
