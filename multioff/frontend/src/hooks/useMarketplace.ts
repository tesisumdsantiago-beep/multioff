import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import type { Account } from "../types/account";

export const useMarketplace = () => {
  return useQuery<Account[]>({
    queryKey: ["marketplace"],
    queryFn: async () => {
      const res = await api.get<Account[]>("/accounts/marketplace");
      return res.data;
    },
  });
};
