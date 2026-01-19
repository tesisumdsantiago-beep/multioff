import { prisma } from "../prisma/client";
import { notificationService } from "./notification.service";
import {
  NotificationType,
  WalletTransactionType,
  WalletBalanceType,
  WalletTransactionSource,
} from "@prisma/client";
import { WalletService } from "./wallet.service";

// ===============================
// Crear intento de pago
// ===============================
export const createPaymentIntent = async ({
  userId,
  accountId,
  method,
}: {
  userId: number;
  accountId: number;
  method: "CARD" | "PAYPAL";
}) => {
  const account = await prisma.account.findUnique({
    where: { id: accountId },
  });

  if (!account) {
    throw new Error("La cuenta no existe");
  }

  if (!account.isAvailable) {
    throw new Error("La cuenta no está disponible");
  }

  if (account.ownerId === userId) {
    throw new Error("No puedes pagar tu propia cuenta");
  }

  return prisma.paymentIntent.create({
    data: {
      amount: account.price,
      status: "PENDING",
      method,
      userId,
      accountId,
    },
  });
};

// ===============================
// Confirmar intento de pago (simulado)
// ===============================
export const confirmPaymentIntent = async (
  paymentIntentId: number,
  simulateSuccess: boolean
) => {
  const intent = await prisma.paymentIntent.findUnique({
    where: { id: paymentIntentId },
    include: {
      account: {
        include: {
          owner: true, 
        },
      },
    },
  });

  if (!intent) {
    throw new Error("Intento de pago no encontrado");
  }

  if (intent.status !== "PENDING") {
    throw new Error("Este intento ya fue procesado");
  }

  if (!simulateSuccess) {
    await prisma.paymentIntent.update({
      where: { id: paymentIntentId },
      data: { status: "FAILED" },
    });

    return { success: false };
  }

  // ===============================
  // ÉXITO SIMULADO
  // ===============================
  const now = new Date();
  const endDate = new Date(now);

  switch (intent.amount) {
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

  // 1️ Marcar intento como SUCCESS
  await prisma.paymentIntent.update({
    where: { id: paymentIntentId },
    data: { status: "SUCCESS" },
  });

  // 2️ Crear transacción (historial de pagos)
  await prisma.transaction.create({
    data: {
      amount: intent.amount,
      status: "SUCCESS",
      userId: intent.userId,
      accountId: intent.accountId,
      paymentMethodId: 1, // mock académico
    },
  });

  // 3️ Crear suscripción
  const subscription = await prisma.subscription.create({
  data: {
    userId: intent.userId,
    accountId: intent.accountId,
    startDate: now,
    endDate,
    active: true,
    status: "ACTIVE",

    escrowStatus: "PENDING",
    escrowCreatedAt: now,
  },
});

  // 4️ Bloquear cuenta
  await prisma.account.update({
    where: { id: intent.accountId },
    data: { isAvailable: false },
  });

  // ===============================
  // BILLETERA – ACREDITAR DINERO AL DUEÑO
  // ===============================
  const sellerWallet = await prisma.wallet.findUnique({
    where: { userId: intent.account.owner.id },
  });

  if (!sellerWallet) {
    throw new Error("Wallet del vendedor no encontrada");
  }

  await WalletService.createTransaction({
  walletId: sellerWallet.id,
  amount: intent.amount,
  type: WalletTransactionType.HOLD,
  balanceType: WalletBalanceType.PENDING,
  source: WalletTransactionSource.SUBSCRIPTION,
  referenceId: subscription.id,
  description: `Pago retenido por suscripción a "${intent.account.title}"`,
});

  // Notificar al dueño
  await notificationService.create({
    userId: intent.account.owner.id,
    type: NotificationType.ACCOUNT_SUBSCRIBED,
    title: "Nueva suscripción",
    message: `Un usuario se ha suscrito a tu cuenta "${intent.account.title}".`,
  });

  return { success: true };
};
