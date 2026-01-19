import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createPaymentIntent,
  confirmPaymentIntent,
} from "../services/payment.service";

export function usePayment() {
  const queryClient = useQueryClient();

  const createIntent = useMutation({
    mutationFn: ({
      accountId,
      method,
    }: {
      accountId: number;
      method: "CARD" | "PAYPAL";
    }) => createPaymentIntent(accountId, method),
  });

  const confirmIntent = useMutation({
    mutationFn: ({
      intentId,
      success,
    }: {
      intentId: number;
      success: boolean;
    }) => confirmPaymentIntent(intentId, success),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscription-history"] });
      queryClient.invalidateQueries({ queryKey: ["marketplace"] });
      queryClient.invalidateQueries({ queryKey: ["featured-accounts"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });

  return { createIntent, confirmIntent };
}
