import { prisma } from "../prisma/client";
import { encrypt, decrypt } from "../shared/security/crypto.service";
import { AccountReviewStatus } from "@prisma/client";
import crypto from "crypto";

/**
 * Precios oficiales definidos por la plataforma
 */
const PLAN_PRICES = {
  WEEK: 5,
  MONTH: 12,
  TRIMESTER: 30,
};

// =====================================================
// Hash único anti-duplicados
// =====================================================
const generateCredentialsHash = (
  login: string,
  password: string,
  platform: string,
  console: string
) =>
  crypto
    .createHash("sha256")
    .update(
      `${login.trim().toLowerCase()}::${password}::${platform.toLowerCase()}::${console.toLowerCase()}`
    )
    .digest("hex");

// ===============================
// Publicar cuenta
// ===============================
export const publishAccount = async (
  data: {
    title: string;
    platform: string;
    console: string;
    subscriptionPlan: "WEEK" | "MONTH" | "TRIMESTER";
    games: any[];
    credentials?: {
      login: string;
      password: string;
      loginType: "EMAIL" | "PHONE";
    };
  },
  userId: number
) => {
  const price = PLAN_PRICES[data.subscriptionPlan];

  return prisma.$transaction(async (tx) => {
    if (data.credentials) {
      const credentialsHash = generateCredentialsHash(
        data.credentials.login,
        data.credentials.password,
        data.platform,
        data.console
      );

      const existing = await tx.accountCredentials.findUnique({
        where: { credentialsHash },
        include: { account: { select: { ownerId: true } } },
      });

      if (existing) {
        if (existing.account.ownerId === userId) {
          throw new Error("Ya publicaste esta cuenta anteriormente.");
        }
        throw new Error(
          "Esta cuenta ya fue publicada por otro usuario."
        );
      }
    }

    const account = await tx.account.create({
      data: {
        title: data.title,
        platform: data.platform,
        console: data.console,
        price,
        games: data.games,
        isAvailable: true,
        reviewStatus: AccountReviewStatus.NORMAL,
        ownerId: userId,
      },
    });

    if (data.credentials) {
      const encryptedLogin = encrypt(data.credentials.login);
      const encryptedPassword = encrypt(data.credentials.password);

      await tx.accountCredentials.create({
        data: {
          accountId: account.id,
          encryptedLogin: encryptedLogin.content,
          encryptedPassword: encryptedPassword.content,
          iv: JSON.stringify({
            login: {
              iv: encryptedLogin.iv,
              tag: encryptedLogin.tag,
            },
            password: {
              iv: encryptedPassword.iv,
              tag: encryptedPassword.tag,
            },
          }),
          loginType: data.credentials.loginType,
          credentialsHash: generateCredentialsHash(
            data.credentials.login,
            data.credentials.password,
            data.platform,
            data.console
          ),
        },
      });
    }

    return account;
  });
};

// ===============================
// Ver credenciales
// ===============================
export const getAccountCredentials = async (
  accountId: number,
  userId: number
) => {
  const account = await prisma.account.findUnique({
    where: { id: accountId },
    include: {
      credentials: true,
      subscriptions: {
        where: { endDate: { gt: new Date() } },
        select: { userId: true },
      },
    },
  });

  if (!account || !account.credentials)
    throw new Error("Credenciales no disponibles");

  const isOwner = account.ownerId === userId;
  const isSubscriber = account.subscriptions.some(
    (s) => s.userId === userId
  );

  if (!isOwner && !isSubscriber)
    throw new Error("No autorizado");

  const cryptoData = JSON.parse(account.credentials.iv);

  return {
    login: decrypt({
      content: account.credentials.encryptedLogin,
      iv: cryptoData.login.iv,
      tag: cryptoData.login.tag,
    }),
    password: decrypt({
      content: account.credentials.encryptedPassword,
      iv: cryptoData.password.iv,
      tag: cryptoData.password.tag,
    }),
    loginType: account.credentials.loginType,
  };
};

// ===============================
// Marketplace 
// ===============================
export const getMarketplaceAccounts = async (userId?: number) =>
  prisma.account.findMany({
    where: {
      isAvailable: true,
      reviewStatus: AccountReviewStatus.NORMAL,
      ...(userId ? { ownerId: { not: userId } } : {}),
    },
    include: {
      owner: { select: { username: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  
// ===============================
// Disponibles (Dashboard) ✅
// ===============================
export const getAvailableAccounts = async (userId?: number) =>
  prisma.account.findMany({
    where: {
      isAvailable: true,
      reviewStatus: AccountReviewStatus.NORMAL,
      ...(userId ? { ownerId: { not: userId } } : {}),
    },
    include: { owner: { select: { username: true } } },
    orderBy: { createdAt: "desc" },
  });

// ===============================
// Destacadas
// ===============================
export const getFeaturedAccounts = async (userId?: number) =>
  prisma.account.findMany({
    where: {
      isAvailable: true,
      reviewStatus: AccountReviewStatus.NORMAL,
      ...(userId ? { ownerId: { not: userId } } : {}),
    },
    include: { owner: { select: { username: true } } },
    orderBy: { createdAt: "desc" },
    take: 10,
  });

// ===============================
// Mis cuentas
// ===============================
export const getMyAccounts = async (userId: number) =>
  prisma.account.findMany({
    where: { ownerId: userId },
    include: {
      subscriptions: {
        where: { endDate: { gt: new Date() } },
        include: { user: { select: { id: true, username: true } } },
      },
    },
    orderBy: { createdAt: "desc" },
  });

// ===============================
// Publicar / ocultar
// ===============================
export const togglePublishAccount = async (
  accountId: number,
  userId: number
) => {
  const account = await prisma.account.findUnique({
    where: { id: accountId },
  });

  if (!account || account.ownerId !== userId)
    throw new Error("No autorizado");

  if (account.reviewStatus === AccountReviewStatus.IN_REVIEW)
    throw new Error("Cuenta en revisión");

  return prisma.account.update({
    where: { id: accountId },
    data: { isAvailable: !account.isAvailable },
  });
};

// ===============================
// Eliminar cuenta
// ===============================
export const deleteAccount = async (
  accountId: number,
  userId: number
) => {
  const account = await prisma.account.findUnique({
    where: { id: accountId },
  });

  if (!account) throw new Error("La cuenta no existe");
  if (account.ownerId !== userId)
    throw new Error("No autorizado");

  if (account.reviewStatus === AccountReviewStatus.IN_REVIEW)
    throw new Error("Cuenta en revisión");

  const activeSubs = await prisma.subscription.count({
    where: { accountId, endDate: { gt: new Date() } },
  });

  if (activeSubs > 0)
    throw new Error("Tiene suscripciones activas");

  await prisma.account.delete({ where: { id: accountId } });
  return { success: true };
};
