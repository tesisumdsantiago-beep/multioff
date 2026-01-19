import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  confirmSubscription,
  disputeSubscription,
} from "../services/escrow.service";

/* ======================================================
   CONFIRMAR ESCROW
====================================================== */
export const useConfirmEscrow = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: confirmSubscription,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["subscription-history"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["wallet"],
      });
      await queryClient.invalidateQueries({
        queryKey: ["my-accounts"],
      });
    },
  });
};

/* ======================================================
   DISPUTAR ESCROW
====================================================== */
export const useDisputeEscrow = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: disputeSubscription,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["subscription-history"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["wallet"],
      });
      await queryClient.invalidateQueries({
        queryKey: ["my-accounts"],
      });
    },
  });
};
