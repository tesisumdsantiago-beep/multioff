import api from "./api";

export const getMyTransactions = async () => {
  const res = await api.get("/transactions");
  return res.data;
};
