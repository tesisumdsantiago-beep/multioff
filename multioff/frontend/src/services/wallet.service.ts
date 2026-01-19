import api from "./api";

export const getWallet = async () => {
  const res = await api.get("/wallet");
  return res.data;
};

export const getWalletBalance = async () => {
  const res = await api.get("/wallet/balance");
  return res.data;
};

export const getWalletTransactions = async () => {
  const res = await api.get("/wallet/transactions");
  return res.data;
};
