import axios from "axios";

const RAWG_URL = "https://api.rawg.io/api/games";
const API_KEY = process.env.RAWG_API_KEY;

export async function fetchGamingNews(platform?: string) {
  const today = new Date().toISOString().split("T")[0];
  const lastMonth = new Date();
  lastMonth.setMonth(lastMonth.getMonth() - 1);

  const params: any = {
    key: API_KEY,
    dates: `${lastMonth.toISOString().split("T")[0]},${today}`,
    ordering: "-released",
    page_size: 25,
  };

  if (platform) {
    params.platforms = platform;
  }

  const { data } = await axios.get(RAWG_URL, { params });
  return data.results;
}
