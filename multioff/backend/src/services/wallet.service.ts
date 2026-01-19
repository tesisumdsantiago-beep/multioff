import { prisma } from "../prisma/client";
import {
  WalletTransactionType,
  WalletBalanceType,
  WalletTransactionSource,
} from "@prisma/client";

export class WalletService {
  /* ===============================
     Obtener wallet por userIda
  ================================ */
  static async getWalletByUserId(userId: number) {
    const wallet = await prisma.wallet.findUnique({
      where: { userId },
      include: {
        transactions: {
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!wallet) {
      throw new Error("Wallet no encontrada para el usuario");
    }

    return wallet;
  }

  /* ===============================
     Calcular saldo desde el ledger
  ================================ */
  static calculateBalance(transactions: any[]) {
  let available = 0;
  let pending = 0;

  for (const tx of transactions) {
    if (tx.balanceType === WalletBalanceType.AVAILABLE) {
      available += tx.amount;
    }

    if (tx.balanceType === WalletBalanceType.PENDING) {
      pending += tx.amount;
    }
  }

  return {
    available,
    pending,
    total: available + pending,
  };
}

  /* ===============================
     Crear movimiento de wallet
  ================================ */
  static async createTransaction(params: {
    walletId: number;
    amount: number;
    type: WalletTransactionType;
    balanceType: WalletBalanceType;
    source: WalletTransactionSource;
    referenceId?: number;
    description?: string;
  }) {
    const {
      walletId,
      amount,
      type,
      balanceType,
      source,
      referenceId,
      description,
    } = params;

    if (amount <= 0) {
      throw new Error("El monto debe ser mayor a 0");
    }

    return prisma.walletTransaction.create({
      data: {
        walletId,
        amount,
        type,
        balanceType,
        source,
        referenceId,
        description,
      },
    });
  }

  /* ===============================
     Obtener balance de un usuario
  ================================ */
  static async getBalanceByUserId(userId: number) {
    const wallet = await this.getWalletByUserId(userId);
    return this.calculateBalance(wallet.transactions);
  }
}
