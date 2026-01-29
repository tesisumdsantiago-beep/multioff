import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";

export function useCancelSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (subscriptionId: number) => {
      const { data } = await api.delete(
        `/protected/subscriptions/${subscriptionId}`
      );
      return data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["subscription-history"],
      });

      queryClient.invalidateQueries({
        queryKey: ["marketplace"],
      });

      queryClient.invalidateQueries({
        queryKey: ["featured-accounts"],
      });

      queryClient.invalidateQueries({
        queryKey: ["my-accounts"],
      });

      queryClient.invalidateQueries({
        queryKey: ["transactions"],
      });

      queryClient.invalidateQueries({
        queryKey: ["wallet"],
      });
    },
  });
}
