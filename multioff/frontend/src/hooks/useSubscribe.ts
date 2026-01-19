import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";

export function useSubscribe() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ accountId }: { accountId: number }) => {
      const { data } = await api.post("/subscriptions", {
        accountId,
      });
      return data;
    },

    onSuccess: () => {
      // Historial de suscripciones
      queryClient.invalidateQueries({
        queryKey: ["subscription-history"],
      });

      // Marketplace
      queryClient.invalidateQueries({
        queryKey: ["marketplace"],
      });

      // Mis cuentas
      queryClient.invalidateQueries({
        queryKey: ["my-accounts"],
      });

      // Dashboard 
      queryClient.invalidateQueries({
        queryKey: ["featured-accounts"],
      });
    },
  });
}
