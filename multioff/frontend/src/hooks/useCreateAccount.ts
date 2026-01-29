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
    mutationFn: async (data: CreateAccountPayload) => {
      const { data: res } = await api.post(
        "/protected/accounts",
        data
      );
      return res;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["marketplace"] });
      queryClient.invalidateQueries({ queryKey: ["my-accounts"] });
    },
  });
};
