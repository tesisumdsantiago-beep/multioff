import api from "./api";

// ==========================
// MÉTODOS DE PAGO
// ==========================

export const getMyPaymentMethods = async () => {
  const { data } = await api.get("/protected/payment-methods");
  return data;
};

export const createPaymentMethod = async (data: {
  type: string;
  brand?: string;
  last4: string;
  holder: string;
  expMonth: number;
  expYear: number;
}) => {
  const res = await api.post("/protected/payment-methods", data);
  return res.data;
};

export const deletePaymentMethod = async (id: number) => {
  const res = await api.delete(`/protected/payment-methods/${id}`);
  return res.data;
};
