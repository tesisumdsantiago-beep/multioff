import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ===============================
// Historial de transacciones del usuario
// ===============================
export const getMyTransactions = async (userId: number) => {
  return prisma.transaction.findMany({
    where: {
      userId,
    },
    include: {
      account: {
        select: {
          title: true,
          platform: true,
        },
      },
      paymentMethod: {
        select: {
          brand: true,
          last4: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};
