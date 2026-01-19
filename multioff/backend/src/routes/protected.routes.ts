import { Router } from "express";
import { PrismaClient } from "@prisma/client";

import { authMiddleware } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";

import { AccountController } from "../controllers/account.controller";
import { SubscriptionController } from "../controllers/subscription.controller";
import {
  deleteMyAccount,
  updateEmail,
} from "../controllers/user.controller";
import { changePasswordController } from "../controllers/auth.controller";

import { createAccountSchema } from "../schemas/account.schema";
import { subscribeSchema } from "../schemas/subscription.schema";

import paymentMethodRoutes from "./payment-method.routes";
import checkoutRoutes from "./checkout.routes";
import transactionRoutes from "./transaction.routes";
import notificationRoutes from "./notification.routes"; // 👈 AÑADIDO

import { PaymentController } from "../controllers/payment.controller";

const router = Router();
const prisma = new PrismaClient();

const accountController = new AccountController();
const subscriptionController = new SubscriptionController();
const paymentController = new PaymentController();

/* ======================================================
   PERFIL
====================================================== */
router.get("/profile", authMiddleware, async (req, res) => {
  const userId = Number((req as any).user.id);

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      username: true,
      email: true, // 👈 AHORA SE DEVUELVE
    },
  });

  return res.json({ user });
});

router.delete("/profile", authMiddleware, deleteMyAccount);

router.put("/profile/password", authMiddleware, changePasswordController);

router.put("/profile/email", authMiddleware, updateEmail); 

/* ======================================================
   CUENTAS
====================================================== */
router.post(
  "/accounts",
  authMiddleware,
  validate(createAccountSchema),
  accountController.createAccount.bind(accountController)
);

router.get(
  "/accounts/my",
  authMiddleware,
  accountController.getMyAccounts.bind(accountController)
);

router.get(
  "/accounts/marketplace",
  authMiddleware,
  accountController.getMarketplace.bind(accountController)
);

router.delete(
  "/accounts/:accountId",
  authMiddleware,
  accountController.deleteAccount.bind(accountController)
);

/* ======================================================
   SUSCRIPCIONES
====================================================== */
router.post(
  "/subscriptions",
  authMiddleware,
  validate(subscribeSchema),
  subscriptionController.subscribe.bind(subscriptionController)
);

router.get(
  "/subscriptions/history",
  authMiddleware,
  subscriptionController.getHistory.bind(subscriptionController)
);

router.delete(
  "/subscriptions/:subscriptionId",
  authMiddleware,
  subscriptionController.cancel.bind(subscriptionController)
);

/* ======================================================
   NOTIFICACIONES 
====================================================== */
router.use("/notifications", authMiddleware, notificationRoutes);

/* ======================================================
   PAGOS Y TRANSACCIONES
====================================================== */
router.use("/payment-methods", authMiddleware, paymentMethodRoutes);
router.use("/checkout", authMiddleware, checkoutRoutes);
router.use("/transactions", authMiddleware, transactionRoutes);

/* ======================================================
   PAGOS (SIMULACIÓN)
====================================================== */
router.post(
  "/payments/intents",
  authMiddleware,
  paymentController.createIntent.bind(paymentController)
);

router.post(
  "/payments/intents/:id/confirm",
  authMiddleware,
  paymentController.confirmIntent.bind(paymentController)
);

export default router;
