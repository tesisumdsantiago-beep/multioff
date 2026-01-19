import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";

export interface CreateAccountPayload {
  title: string;
  platform: string;
  console: string;
  price: number;
  subscriptionPlan: "WEEK" | "MONTH" | "TRIMESTER";
  games: any[];
}

export const useCreateAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: any) => {
      const res = await api.post("/accounts", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["marketplace"] });
      queryClient.invalidateQueries({ queryKey: ["my-accounts"] });
    },
  });
};