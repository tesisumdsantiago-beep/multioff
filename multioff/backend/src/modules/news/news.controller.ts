import { Request, Response } from "express";
import { getNews } from "./news.service";

export async function getNewsController(
  req: Request,
  res: Response
) {
  try {
    const news = await getNews();
    res.json(news);
  } catch (error) {
    console.error("❌ Error en /api/news:", error);
    res.status(500).json({ message: "Error obteniendo novedades" });
  }
}
