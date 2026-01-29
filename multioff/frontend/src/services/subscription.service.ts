import api from "./api";

// ===============================
// Historial de suscripciones
// ===============================
export const getMySubscriptionHistory = async () => {
  const { data } = await api.get(
    "/protected/subscriptions/history"
  );
  return data;
};

// ===============================
// Cancelar suscripción
// ===============================
export const cancelSubscription = async (
  subscriptionId: number
) => {
  const { data } = await api.delete(
    `/protected/subscriptions/${subscriptionId}`
  );
  return data;
};
