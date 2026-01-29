import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { AccountController } from "../controllers/account.controller";
import { validate } from "../middleware/validate.middleware";
import { createAccountSchema } from "../schemas/account.schema";

const router = Router();
const accountController = new AccountController();

// =====================
// CREAR CUENTA (PRIVADO)
// =====================
router.post(
  "/",
  authMiddleware,
  validate(createAccountSchema),
  accountController.createAccount.bind(accountController)
);

// =====================
// MIS CUENTAS (PRIVADO)
// =====================
router.get(
  "/my",
  authMiddleware,
  accountController.getMyAccounts.bind(accountController)
);

// =====================
// MARKETPLACE (PÚBLICO)
// =====================
router.get(
  "/marketplace",
  accountController.getMarketplace.bind(accountController)
);

// =====================
// PUBLICAR / OCULTAR (PRIVADO)
// =====================
router.patch(
  "/:accountId/toggle-publish",
  authMiddleware,
  accountController.togglePublish.bind(accountController)
);

// =====================
// DISPONIBLES (PÚBLICO – DASHBOARD)
// =====================
router.get(
  "/available",
  accountController.getAvailable.bind(accountController)
);

// =====================
// DESTACADAS (PÚBLICO)
// =====================
router.get(
  "/featured",
  accountController.getFeatured.bind(accountController)
);

// =====================
// VER CREDENCIALES (PRIVADO)
// =====================
router.get(
  "/:accountId/credentials",
  authMiddleware,
  accountController.getCredentials.bind(accountController)
);

// =====================
// ELIMINAR CUENTA (PRIVADO)
// =====================
router.delete(
  "/:accountId",
  authMiddleware,
  accountController.deleteAccount.bind(accountController)
);

export default router;
