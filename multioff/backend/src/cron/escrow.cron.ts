import cron from "node-cron";
import { prisma } from "../prisma/client";
import {
  WalletTransactionType,
  WalletBalanceType,
  WalletTransactionSource,
  EscrowStatus,
  NotificationType,
} from "@prisma/client";
import { notificationService } from "../services/notification.service";


export const startEscrowAutoReleaseCron = () => {
  cron.schedule("*/5 * * * *", async () => {
    const now = new Date();
    const limit = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    try {
      const pendingSubscriptions = await prisma.subscription.findMany({
        where: {
          escrowStatus: EscrowStatus.PENDING,
          escrowCreatedAt: {
            lte: limit,
          },
        },
        include: {
          account: {
            include: {
              owner: true,
            },
          },
        },
      });

      for (const subscription of pendingSubscriptions) {
        const wallet = await prisma.wallet.findUnique({
          where: { userId: subscription.account.ownerId },
        });

        if (!wallet) continue;

        
        await prisma.walletTransaction.create({
          data: {
            walletId: wallet.id,
            amount: subscription.account.price,
            type: WalletTransactionType.RELEASE,
            balanceType: WalletBalanceType.AVAILABLE,
            source: WalletTransactionSource.SUBSCRIPTION,
            referenceId: subscription.id,
            description: "Escrow liberado automáticamente (24h)",
          },
        });

        
        await prisma.subscription.update({
          where: { id: subscription.id },
          data: {
            escrowStatus: EscrowStatus.AUTO_RELEASE,
            escrowReleasedAt: new Date(),
            active: false,
            status: "CANCELED",
          },
        });

        
        await notificationService.create({
          userId: subscription.account.ownerId,
          type: NotificationType.SYSTEM,
          title: "Escrow liberado automáticamente",
          message: `La suscripción a tu cuenta "${subscription.account.title}" fue confirmada automáticamente tras 24 horas. El dinero ya está disponible en tu billetera.`,
        });
      }

      if (pendingSubscriptions.length > 0) {
        console.log(
          `🔓 Escrow auto-liberado para ${pendingSubscriptions.length} suscripciones`
        );
      }
    } catch (error) {
      console.error("❌ Error en cron de escrow:", error);
    }
  });
};
