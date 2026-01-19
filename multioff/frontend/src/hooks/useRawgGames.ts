import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

export function useRawgGames(
  search: string,
  platform?: string
) {
  return useQuery({
    queryKey: ["rawg-games", search, platform],
    enabled: search.length >= 2,
    queryFn: async () => {
      const { data } = await api.get("/rawg", {
        params: {
          search,
          platform,
        },
      });

      return data as {
        id: number;
        name: string;
        background_image: string;
      }[];
    },
  });
}
