import { prisma } from "../prisma/client";

/**
 * Crear una cuenta de videojuego
 */
export const createAccount = (data: {
  title: string;
  platform: string;
  console: string;
  price: number;
  games: any;
  ownerId: number;
}) => {
  return prisma.account.create({
    data: {
      title: data.title,
      platform: data.platform,
      console: data.console,
      price: data.price,
      games: data.games,
      owner: {
        connect: { id: data.ownerId },
      },
    },
  });
};

export const findAvailableAccounts = (excludeUserId: number) => {
  return prisma.account.findMany({
    where: {
      isAvailable: true,
      owner: {
        id: { not: excludeUserId },
      },
      subscriptions: {
        none: {
          status: "ACTIVE",
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

/**
 * Marketplace público de cuentas
 */
export const findMarketplaceAccounts = (userId: number) => {
  return prisma.account.findMany({
    where: {
      isAvailable: true,
      ownerId: {
        not: userId,
      },
      subscriptions: {
        none: {
          status: "ACTIVE",
        },
      },
    },
    select: {
      id: true,
      title: true,
      platform: true,
      console: true,
      price: true,
      games: true,
      createdAt: true,
      owner: {
        select: {
          id: true,
          username: true,
          email: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};
