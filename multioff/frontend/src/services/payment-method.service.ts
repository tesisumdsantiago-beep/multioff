import api from "./api";

export const getMyPaymentMethods = async () => {
  const res = await api.get("/payment-methods");
  return res.data;
};

export const createPaymentMethod = async (data: {
  type: string;
  brand?: string;
  last4: string;
  holder: string;
  expMonth: number;
  expYear: number;
}) => {
  const res = await api.post("/payment-methods", data);
  return res.data;
};

export const deletePaymentMethod = async (id: number) => {
  const res = await api.delete(`/payment-methods/${id}`);
  return res.data;
};
