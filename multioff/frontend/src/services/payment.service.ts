import api from "./api";

// ===============================
// Crear intento de pago
// ===============================
export const createPaymentIntent = async (
  accountId: number,
  method: "CARD" | "PAYPAL"
) => {
  const { data } = await api.post(
    "/protected/payments/intents",
    {
      accountId,
      method,
    }
  );
  return data;
};

// ===============================
// Confirmar intento de pago
// ===============================
export const confirmPaymentIntent = async (
  intentId: number,
  success: boolean
) => {
  const { data } = await api.post(
    `/protected/payments/intents/${intentId}/confirm`,
    { success }
  );
  return data;
};
