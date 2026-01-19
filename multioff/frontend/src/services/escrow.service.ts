import api from "./api";

export const confirmSubscription = async (subscriptionId: number) => {
  const res = await api.post(`/escrow/${subscriptionId}/confirm`);
  return res.data;
};

export const disputeSubscription = async (subscriptionId: number) => {
  const res = await api.post(`/escrow/${subscriptionId}/dispute`);
  return res.data;
};
