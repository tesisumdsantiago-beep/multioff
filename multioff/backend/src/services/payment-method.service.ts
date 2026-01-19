import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ===============================
// Obtener métodos de pago del usuario
// ===============================
export const getMyPaymentMethods = async (userId: number) => {
  return prisma.paymentMethod.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
};

// ===============================
// Crear método de pago (simulado)
// ===============================
export const createPaymentMethod = async (
  userId: number,
  data: {
    type: string;
    brand?: string;
    last4: string;
    holder: string;
    expMonth: number;
    expYear: number;
  }
) => {
  return prisma.paymentMethod.create({
    data: {
      ...data,
      userId,
    },
  });
};

// ===============================
// Eliminar método de pago
// ===============================
export const deletePaymentMethod = async (
  userId: number,
  paymentMethodId: number
) => {
  const method = await prisma.paymentMethod.findUnique({
    where: { id: paymentMethodId },
  });

  if (!method || method.userId !== userId) {
    throw new Error("Método de pago no encontrado");
  }

  return prisma.paymentMethod.delete({
    where: { id: paymentMethodId },
  });
};
