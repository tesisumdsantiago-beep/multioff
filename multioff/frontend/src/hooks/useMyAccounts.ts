import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import type { Account } from "../types/account";

export const useMyAccounts = () => {
  return useQuery<Account[]>({
    queryKey: ["my-accounts"], 
    queryFn: async () => {
      const res = await api.get<Account[]>("/accounts/my");
      return res.data;
    },
  });
};
