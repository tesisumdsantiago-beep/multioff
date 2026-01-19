import { useQuery } from "@tanstack/react-query";
import {
  getWallet,
  getWalletBalance,
  getWalletTransactions,
} from "../services/wallet.service";

/* ======================================================
   WALLET COMPLETA (balance + transactions)
====================================================== */
export const useWallet = () => {
  return useQuery({
    queryKey: ["wallet"],
    queryFn: getWallet,
    staleTime: 0,
    refetchOnWindowFocus: true,
  });
};

/* ======================================================
   SOLO BALANCE
====================================================== */
export const useWalletBalance = () => {
  return useQuery({
    queryKey: ["wallet-balance"],
    queryFn: getWalletBalance,
    staleTime: 0,
  });
};

/* ======================================================
   SOLO TRANSACTIONS
====================================================== */
export const useWalletTransactions = () => {
  return useQuery({
    queryKey: ["wallet-transactions"],
    queryFn: getWalletTransactions,
    staleTime: 0,
  });
};
