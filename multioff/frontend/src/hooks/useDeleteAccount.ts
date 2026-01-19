import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";

export function useDeleteAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (accountId: number) => {
      const { data } = await api.delete(`/accounts/${accountId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-accounts"] });
    },
  });
}
