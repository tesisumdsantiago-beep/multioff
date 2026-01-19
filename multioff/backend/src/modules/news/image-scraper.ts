import axios from "axios";
import { parse } from "node-html-parser";

export async function extractOgImage(url: string): Promise<string | null> {
  try {
    const { data } = await axios.get(url, {
      timeout: 5000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; MultioffBot/1.0; +https://multioff.app)",
      },
    });

    const root = parse(data);

    const ogImage =
      root
        .querySelector('meta[property="og:image"]')
        ?.getAttribute("content") ||
      root
        .querySelector('meta[name="twitter:image"]')
        ?.getAttribute("content");

    return ogImage || null;
  } catch (error) {
    console.warn("⚠️ No se pudo extraer imagen:", url);
    return null;
  }
}
