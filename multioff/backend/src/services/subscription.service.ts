import { prisma } from "../prisma/client";
import { notificationService } from "./notification.service";
import { NotificationType } from "@prisma/client";

// ===============================
// Expirar y avisar suscripciones
// ===============================
const expireSubscriptionsIfNeeded = async (userId: number) => {
  const now = new Date();
  const in24Hours = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  const subscriptions = await prisma.subscription.findMany({
    where: {
      userId,
      active: true,
    },
    include: {
      account: true,
    },
  });

  for (const sub of subscriptions) {
    // Aviso de expiración (24h antes)
    if (sub.endDate <= in24Hours && sub.endDate > now) {
      await notificationService.create({
        userId: sub.userId,
        type: NotificationType.SUBSCRIPTION_EXPIRING,
        title: "Tu suscripción está por expirar",
        message: `Tu suscripción a la cuenta "${sub.account.title}" expirará pronto.`,
      });
    }

    // Expirada
    if (sub.endDate <= now) {
      await prisma.subscription.update({
        where: { id: sub.id },
        data: {
          active: false,
          status: "EXPIRED",
        },
      });

      // Liberar cuenta
      await prisma.account.update({
        where: { id: sub.accountId },
        data: { isAvailable: true },
      });

      // Notificar dueño
      await notificationService.create({
        userId: sub.account.ownerId,
        type: NotificationType.SUBSCRIPTION_EXPIRED,
        title: "Suscripción expirada",
        message: `La suscripción a tu cuenta "${sub.account.title}" ha expirado.`,
      });

      // Notificar suscriptor
      await notificationService.create({
        userId: sub.userId,
        type: NotificationType.SUBSCRIPTION_EXPIRED,
        title: "Suscripción expirada",
        message: `Tu suscripción a "${sub.account.title}" ha expirado.`,
      });
    }
  }
};

// ===============================
// Suscribirse
// ===============================
export const subscribeToAccount = async (
  userId: number,
  accountId: number
) => {
  const account = await prisma.account.findUnique({
    where: { id: accountId },
    include: {
      owner: true,
    },
  });

  if (!account) {
    throw new Error("La cuenta no existe");
  }

  // COMPARACIÓN CORRECTA
  if (account.owner.id === userId) {
    throw new Error("No puedes suscribirte a tu propia cuenta");
  }

  if (!account.isAvailable) {
    throw new Error("La cuenta no está disponible");
  }

  const activeSubscription = await prisma.subscription.findFirst({
    where: {
      userId,
      accountId,
      active: true,
    },
  });

  if (activeSubscription) {
    throw new Error("Ya tienes una suscripción activa");
  }

  const startDate = new Date();
  const endDate = new Date(startDate);

  switch (account.price) {
    case 5:
      endDate.setDate(endDate.getDate() + 7);
      break;
    case 12:
      endDate.setDate(endDate.getDate() + 30);
      break;
    case 30:
      endDate.setDate(endDate.getDate() + 90);
      break;
    default:
      throw new Error("Plan inválido");
  }

  const subscription = await prisma.subscription.create({
    data: {
      userId,
      accountId,
      active: true,
      status: "ACTIVE",
      startDate,
      endDate,
    },
  });

  await prisma.account.update({
    where: { id: accountId },
    data: { isAvailable: false },
  });

  // NOTIFICACIÓN AL DUEÑO 
  await notificationService.create({
    userId: account.owner.id,
    type: NotificationType.ACCOUNT_SUBSCRIBED,
    title: "Nueva suscripción",
    message: `Un usuario se suscribió a tu cuenta "${account.title}".`,
  });

  return subscription;
};

// ===============================
// Historial
// ===============================
export const getMySubscriptionHistory = async (userId: number) => {
  await expireSubscriptionsIfNeeded(userId);

  return prisma.subscription.findMany({
    where: { userId },
    include: {
      account: {
        include: {
          owner: { select: { username: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
};

// ===============================
// Cancelar suscripción
// ===============================
export const cancelSubscription = async (
  userId: number,
  subscriptionId: number
) => {
  const subscription = await prisma.subscription.findUnique({
    where: { id: subscriptionId },
    include: { account: true },
  });

  if (!subscription) throw new Error("Suscripción no encontrada");
  if (subscription.userId !== userId) throw new Error("No autorizado");
  if (!subscription.active)
    throw new Error("Ya cancelada o expirada");

  const canceled = await prisma.subscription.update({
    where: { id: subscriptionId },
    data: {
      active: false,
      status: "CANCELED",
      endDate: new Date(),
    },
  });

  await prisma.account.update({
    where: { id: subscription.accountId },
    data: { isAvailable: true },
  });

  //  Notificar dueño
  await notificationService.create({
    userId: subscription.account.ownerId,
    type: NotificationType.ACCOUNT_UNSUBSCRIBED,
    title: "Suscripción cancelada",
    message: `Un usuario canceló la suscripción a "${subscription.account.title}".`,
  });

  return canceled;
};
