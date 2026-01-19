import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

export const useGamingNews = (platform?: string) => {
  return useQuery({
    queryKey: ["gaming-news", platform],
    queryFn: async () => {
      const { data } = await api.get("/news", {
        params: { platform },
      });
      return data;
    },
    staleTime: 1000 * 60 * 10, 
  });
};
