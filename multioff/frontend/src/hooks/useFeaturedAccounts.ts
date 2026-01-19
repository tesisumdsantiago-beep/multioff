import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

export function useFeaturedAccounts() {
  return useQuery({
    queryKey: ["featured-accounts"],
    queryFn: async () => {
      const { data } = await api.get("/accounts/featured");
      return data;
    },
  });
}
