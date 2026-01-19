import cron from "node-cron";
import { prisma } from "../prisma/client";
import { notificationService } from "../services/notification.service";
import { NotificationType } from "@prisma/client";


export const startSubscriptionExpirationJob = () => {
  cron.schedule("0 */12 * * *", async () => {
    console.log("🕒 [CRON] Revisando suscripciones...");

    const now = new Date();
    const in24Hours = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const subscriptions = await prisma.subscription.findMany({
      where: {
        active: true,
      },
      include: {
        account: true,
      },
    });

    for (const sub of subscriptions) {
      const subscriptionTag = `[SUB:${sub.id}]`;
      if (sub.endDate <= in24Hours && sub.endDate > now) {
        const alreadyNotified = await prisma.notification.findFirst({
          where: {
            userId: sub.userId,
            type: NotificationType.SUBSCRIPTION_EXPIRING,
            message: {
              contains: subscriptionTag,
            },
          },
        });

        if (!alreadyNotified) {
          await notificationService.create({
            userId: sub.userId,
            type: NotificationType.SUBSCRIPTION_EXPIRING,
            title: "Tu suscripción está por expirar",
            message: `${subscriptionTag} Tu suscripción a "${sub.account.title}" expirará pronto.`,
          });
        }
      }

      if (sub.endDate <= now) {
        
        await prisma.subscription.update({
          where: { id: sub.id },
          data: {
            active: false,
            status: "EXPIRED",
          },
        });
        await prisma.account.update({
          where: { id: sub.accountId },
          data: { isAvailable: true },
        });
        const ownerExpired = await prisma.notification.findFirst({
          where: {
            userId: sub.account.ownerId,
            type: NotificationType.SUBSCRIPTION_EXPIRED,
            message: {
              contains: subscriptionTag,
            },
          },
        });

        if (!ownerExpired) {
          await notificationService.create({
            userId: sub.account.ownerId,
            type: NotificationType.SUBSCRIPTION_EXPIRED,
            title: "Suscripción expirada",
            message: `${subscriptionTag} La suscripción a tu cuenta "${sub.account.title}" ha expirado.`,
          });
        }        
        const userExpired = await prisma.notification.findFirst({
          where: {
            userId: sub.userId,
            type: NotificationType.SUBSCRIPTION_EXPIRED,
            message: {
              contains: subscriptionTag,
            },
          },
        });

        if (!userExpired) {
          await notificationService.create({
            userId: sub.userId,
            type: NotificationType.SUBSCRIPTION_EXPIRED,
            title: "Suscripción expirada",
            message: `${subscriptionTag} Tu suscripción a "${sub.account.title}" ha expirado.`,
          });
        }
      }
    }
  });
};
