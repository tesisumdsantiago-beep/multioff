import { z } from "zod";

// ===============================
// Suscribirse a una cuenta
// ===============================
export const subscribeSchema = z.object({
  accountId: z.coerce.number(),
});

// ===============================
// Cancelar suscripción
// ===============================
export const cancelSubscriptionSchema = z.object({
  subscriptionId: z.coerce.number(),
});
