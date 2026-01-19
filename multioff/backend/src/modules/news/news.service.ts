import { fetchGamingRssNews } from "./rss.adapter";
import { fetchGamingNews } from "./rawg.adapter";
import {
  getCachedNews,
  isCacheValid,
  setCache,
} from "./news.cache";


const FORBIDDEN_KEYWORDS = [
  "sex",
  "sexual",
  "nsfw",
  "nudity",
  "nude",
  "hentai",
  "erotic",
  "porn",
  "adult",
  "mature",
  "хентай", 
  "ecchi",
];

export async function getNews() {
  
  if (isCacheValid()) {
    return getCachedNews();
  }

  
  const [rssNews, rawgGames] = await Promise.allSettled([
    fetchGamingRssNews(), 
    fetchGamingNews(),    
  ]);

  
  const articles =
    rssNews.status === "fulfilled" ? rssNews.value : [];

  
  const games =
    rawgGames.status === "fulfilled"
      ? rawgGames.value
          .filter((game: any) => {
            
            if (
              game.esrb_rating &&
              ["adults-only", "mature"].includes(
                game.esrb_rating.slug
              )
            ) {
              return false;
            }

            
            if (Array.isArray(game.tags)) {
              const tagText = game.tags
                .map(
                  (t: any) =>
                    `${t.slug} ${t.name}`.toLowerCase()
                )
                .join(" ");

              if (
                FORBIDDEN_KEYWORDS.some((k) =>
                  tagText.includes(k)
                )
              ) {
                return false;
              }
            }

            
            if (Array.isArray(game.genres)) {
              const genreText = game.genres
                .map((g: any) => g.name.toLowerCase())
                .join(" ");

              if (
                FORBIDDEN_KEYWORDS.some((k) =>
                  genreText.includes(k)
                )
              ) {
                return false;
              }
            }

            
            if (!game.background_image) return false;

            return true;
          })
          .map((game: any) => ({
            id: `rawg-${game.id}`,
            title: game.name,
            summary: game.slug.replace(/-/g, " "),
            image: game.background_image,
            publishedAt:
              game.released || new Date().toISOString(),
            sourceUrl: `https://rawg.io/games/${game.slug}`,
            type: "game",
            source: "RAWG",
            lang: "en",
          }))
      : [];

  
  const combined = [...articles, ...games].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() -
      new Date(a.publishedAt).getTime()
  );

  setCache(combined);
  return combined;
}
