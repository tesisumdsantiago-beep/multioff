import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";

export const useTogglePublish = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (accountId: number) =>
      api.patch(`/accounts/${accountId}/toggle-publish`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-accounts"] });
      queryClient.invalidateQueries({ queryKey: ["marketplace"] });
    },
  });
};
