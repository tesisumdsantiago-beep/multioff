import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const checkoutAccount = async (
  userId: number,
  accountId: number,
  paymentMethodId: number
) => {
  const account = await prisma.account.findUnique({
    where: { id: accountId },
  });

  if (!account || !account.isAvailable) {
    throw new Error("La cuenta no está disponible");
  }

  
  const method = await prisma.paymentMethod.findUnique({
    where: { id: paymentMethodId },
  });

  if (!method || method.userId !== userId) {
    throw new Error("Método de pago inválido");
  }

  
  await new Promise((r) => setTimeout(r, 1500));

  
  const transaction = await prisma.transaction.create({
    data: {
      amount: account.price,
      status: "SUCCESS",
      paymentMethodId,
      userId,
      accountId,
    },
  });

  
  const subscription = await prisma.subscription.create({
    data: {
      userId,
      accountId,
      startDate: new Date(),
      endDate: new Date(
        new Date().setMonth(new Date().getMonth() + 1)
      ),
      active: true,
    },
  });

  
  await prisma.account.update({
    where: { id: accountId },
    data: { isAvailable: false },
  });

  return { transaction, subscription };
};
