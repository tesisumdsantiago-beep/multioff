import api from "./api";

// ===============================
// Historial de transacciones
// ===============================
export const getMyTransactions = async () => {
  const { data } = await api.get("/protected/transactions");
  return data;
};
