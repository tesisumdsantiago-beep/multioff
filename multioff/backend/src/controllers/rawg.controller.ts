import { Request, Response } from "express";
import axios from "axios";

const RAWG_API_URL = "https://api.rawg.io/api/games";
const RAWG_API_KEY = process.env.RAWG_API_KEY;

export async function getRawgGames(req: Request, res: Response) {
  try {
    const { search, platform } = req.query;

    if (!search || typeof search !== "string") {
      return res.json([]);
    }

    const params: any = {
      key: RAWG_API_KEY,
      search,
      page_size: 10,
    };

    if (platform) {
      
      const PLATFORM_MAP: Record<string, number> = {
        PlayStation: 18,
        Xbox: 1,
        Steam: 4,
        PC: 4,
      };

      if (PLATFORM_MAP[platform as string]) {
        params.platforms = PLATFORM_MAP[platform as string];
      }
    }

    const { data } = await axios.get(RAWG_API_URL, { params });

    
    const games = (data.results || []).map((game: any) => ({
      id: game.id,
      name: game.name,
      background_image: game.background_image,
    }));

    return res.json(games);
  } catch (error) {
    console.error("❌ RAWG error:", error);
    return res.status(500).json([]);
  }
}
