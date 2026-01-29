import api from "./api";

export const getWallet = async () => {
  const { data } = await api.get("/protected/wallet");
  return data;
};

export const getWalletBalance = async () => {
  const { data } = await api.get("/protected/wallet/balance");
  return data;
};

export const getWalletTransactions = async () => {
  const { data } = await api.get("/protected/wallet/transactions");
  return data;
};
