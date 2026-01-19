import { useQuery } from "@tanstack/react-query";
import { getMyPaymentMethods } from "../services/payment-method.service";

export const useMyPaymentMethods = () => {
  return useQuery({
    queryKey: ["payment-methods"],
    queryFn: getMyPaymentMethods,
  });
};
