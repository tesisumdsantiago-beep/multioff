import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import type { Subscription } from "../types/subscription";

export const useMySubscriptions = () => {
  return useQuery<Subscription[]>({
    queryKey: ["my-subscriptions"],
    queryFn: async () => {
      const res = await api.get<Subscription[]>("/subscriptions/my");
      return res.data;
    },
  });
};
