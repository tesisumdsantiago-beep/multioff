import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import type { Subscription } from "../types/subscription";

export const useSubscriptionHistory = () => {
  return useQuery<Subscription[]>({
    queryKey: ["subscription-history"],
    queryFn: async () => {
      const res = await api.get<Subscription[]>(
        "/subscriptions/history"
      );
      return res.data;
    },
  });
};
