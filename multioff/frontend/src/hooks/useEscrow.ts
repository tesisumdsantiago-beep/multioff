// Multioff_programa/multioff/frontend/src/hooks/useEscrow.ts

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
      // 🔁 Suscripciones
      await queryClient.refetchQueries({
        queryKey: ["subscription-history"],
      });

      // 💰 Wallet (CLAVE para actualización inmediata)
      await queryClient.refetchQueries({
        queryKey: ["wallet"],
      });
      await queryClient.refetchQueries({
        queryKey: ["wallet-balance"],
      });
      await queryClient.refetchQueries({
        queryKey: ["wallet-transactions"],
      });

      // 📦 Cuentas del usuario
      await queryClient.refetchQueries({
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
      // 🔁 Suscripciones
      await queryClient.refetchQueries({
        queryKey: ["subscription-history"],
      });

      // 💰 Wallet (CLAVE)
      await queryClient.refetchQueries({
        queryKey: ["wallet"],
      });
      await queryClient.refetchQueries({
        queryKey: ["wallet-balance"],
      });
      await queryClient.refetchQueries({
        queryKey: ["wallet-transactions"],
      });

      // 📦 Cuentas del usuario
      await queryClient.refetchQueries({
        queryKey: ["my-accounts"],
      });
    },
  });
};
