import { prisma } from "../prisma/client";
import {
  WalletTransactionType,
  WalletBalanceType,
  WalletTransactionSource,
  EscrowStatus,
  NotificationType,
  AccountReviewStatus,
} from "@prisma/client";
import { notificationService } from "./notification.service";

export class EscrowService {
  // ======================================================
  // ✅ CONFIRMAR SUSCRIPCIÓN
  // ======================================================
  static async confirmSubscription(
    userId: number,
    subscriptionId: number
  ) {
    const subscription = await prisma.subscription.findUnique({
      where: { id: subscriptionId },
      include: {
        account: {
          include: { owner: true },
        },
      },
    });

    if (!subscription) {
      throw new Error("Suscripción no encontrada");
    }

    if (subscription.userId !== userId) {
      throw new Error("No autorizado");
    }

    // 🔒 NUEVO: validar que la suscripción esté ACTIVA
    if (subscription.status !== "ACTIVE") {
      throw new Error("La suscripción no está activa");
    }

    if (subscription.escrowStatus !== EscrowStatus.PENDING) {
      throw new Error("El escrow ya fue procesado");
    }

    // 1️⃣ Actualizar estado del escrow
    await prisma.subscription.update({
      where: { id: subscriptionId },
      data: {
        escrowStatus: EscrowStatus.CONFIRMED,
        escrowReleasedAt: new Date(),
      },
    });

    // 2️⃣ Obtener wallet del vendedor
    const sellerWallet = await prisma.wallet.findUnique({
      where: { userId: subscription.account.ownerId },
    });

    if (!sellerWallet) {
      throw new Error("Wallet del vendedor no encontrada");
    }

    // 3️⃣ Quitar dinero retenido
    await prisma.walletTransaction.create({
      data: {
        walletId: sellerWallet.id,
        amount: -subscription.account.price,
        type: WalletTransactionType.RELEASE,
        balanceType: WalletBalanceType.PENDING,
        source: WalletTransactionSource.SUBSCRIPTION,
        referenceId: subscription.id,
        description: "Liberación de dinero retenido (escrow confirmado)",
      },
    });

    // 4️⃣ Agregar dinero disponible
    await prisma.walletTransaction.create({
      data: {
        walletId: sellerWallet.id,
        amount: subscription.account.price,
        type: WalletTransactionType.RELEASE,
        balanceType: WalletBalanceType.AVAILABLE,
        source: WalletTransactionSource.SUBSCRIPTION,
        referenceId: subscription.id,
        description: "Escrow liberado a saldo disponible",
      },
    });

    // 5️⃣ Notificar al vendedor
    await notificationService.create({
      userId: subscription.account.ownerId,
      type: NotificationType.SYSTEM,
      title: "Escrow confirmado",
      message: `El comprador confirmó que la cuenta "${subscription.account.title}" es válida. El dinero ya está disponible en tu billetera.`,
    });

    return {
      success: true,
      message:
        "Suscripción confirmada. El dinero fue movido de retenido a disponible.",
    };
  }

  // ======================================================
  // ❌ REPORTAR PROBLEMA
  // ======================================================
  static async disputeSubscription(
    userId: number,
    subscriptionId: number
  ) {
    const subscription = await prisma.subscription.findUnique({
      where: { id: subscriptionId },
      include: {
        account: {
          include: { owner: true },
        },
      },
    });

    if (!subscription) {
      throw new Error("Suscripción no encontrada");
    }

    if (subscription.userId !== userId) {
      throw new Error("No autorizado");
    }

    // 🔒 NUEVO: validar que la suscripción esté ACTIVA
    if (subscription.status !== "ACTIVE") {
      throw new Error("La suscripción no está activa");
    }

    if (subscription.escrowStatus !== EscrowStatus.PENDING) {
      throw new Error("El escrow ya fue procesado");
    }

    // 1️⃣ Cancelar suscripción + marcar disputa
    await prisma.subscription.update({
      where: { id: subscriptionId },
      data: {
        escrowStatus: EscrowStatus.DISPUTED,
        active: false,
        status: "CANCELED",
      },
    });

    // 2️⃣ Poner cuenta en revisión
    await prisma.account.update({
      where: { id: subscription.accountId },
      data: {
        isAvailable: false,
        reviewStatus: AccountReviewStatus.IN_REVIEW,
      },
    });

    // 3️⃣ Notificar al vendedor
    await notificationService.create({
      userId: subscription.account.ownerId,
      type: NotificationType.SYSTEM,
      title: "Cuenta en revisión",
      message: `La cuenta "${subscription.account.title}" fue reportada por el comprador. El dinero permanece retenido hasta que soporte resuelva el caso.`,
    });

    return {
      success: true,
      message:
        "Problema reportado. La suscripción fue cancelada y la cuenta está en revisión.",
    };
  }
}
