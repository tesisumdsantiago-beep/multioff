import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import type { Subscription } from "../types/subscription";

export const useSubscriptionHistory = () => {
  return useQuery<Subscription[]>({
    queryKey: ["subscription-history"],
    queryFn: async () => {
      const { data } = await api.get<Subscription[]>(
        "/protected/subscriptions/history"
      );
      return data;
    },
    retry: false,
    staleTime: 1000 * 60 * 5, 
  });
};
