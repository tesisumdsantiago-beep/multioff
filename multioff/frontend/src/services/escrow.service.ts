import api from "./api";

// ===============================
// Confirmar que la cuenta es válida
// ===============================
export const confirmSubscription = async (subscriptionId: number) => {
  const { data } = await api.post(
    `/protected/escrow/${subscriptionId}/confirm`
  );
  return data;
};

// ===============================
// Reportar problema (disputa)
// ===============================
export const disputeSubscription = async (
  subscriptionId: number
) => {
  const { data } = await api.post(
    `/protected/escrow/${subscriptionId}/dispute`
  );
  return data;
};
