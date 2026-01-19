let cachedNews: any[] = [];
let lastFetch = 0;

const CACHE_TTL = 1000 * 60 * 30; 

export function getCachedNews() {
  return cachedNews;
}

export function isCacheValid() {
  return Date.now() - lastFetch < CACHE_TTL;
}

export function setCache(news: any[]) {
  cachedNews = news;
  lastFetch = Date.now();
}
