import { useQuery } from "@tanstack/react-query";
import { getMyTransactions } from "../services/transaction.service";

export const useMyTransactions = () => {
  return useQuery({
    queryKey: ["transactions"],
    queryFn: getMyTransactions,
  });
};
