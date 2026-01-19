import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

export const useAvailableAccounts = () => {
  return useQuery({
    queryKey: ["available-accounts"],
    queryFn: async () => {
      const { data } = await api.get("/accounts/available");
      return data;
    },
  });
};
