import api from "./api";

// crear intento
export const createPaymentIntent = async (
  accountId: number,
  method: "CARD" | "PAYPAL"
) => {
  const { data } = await api.post("/payments/intents", {
    accountId,
    method,
  });
  return data;
};

// confirmar intento
export const confirmPaymentIntent = async (
  intentId: number,
  success: boolean
) => {
  const { data } = await api.post(
    `/payments/intents/${intentId}/confirm`,
    { success }
  );
  return data;
};
