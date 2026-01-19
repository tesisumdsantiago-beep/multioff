import { useQuery } from "@tanstack/react-query";
import {
  getWallet,
  getWalletBalance,
  getWalletTransactions,
} from "../services/wallet.service";

export const useWallet = () => {
  return useQuery({
    queryKey: ["wallet"],
    queryFn: getWallet,
  });
};

export const useWalletBalance = () => {
  return useQuery({
    queryKey: ["wallet-balance"],
    queryFn: getWalletBalance,
  });
};

export const useWalletTransactions = () => {
  return useQuery({
    queryKey: ["wallet-transactions"],
    queryFn: getWalletTransactions,
  });
};
