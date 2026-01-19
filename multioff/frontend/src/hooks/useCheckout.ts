import { useMutation } from "@tanstack/react-query";
import api from "../services/api";

export const useCheckout = () => {
  return useMutation({
    mutationFn: async (data: {
      accountId: number;
      paymentMethodId: number;
    }) => {
      const res = await api.post("/checkout", data);
      return res.data;
    },
  });
};
