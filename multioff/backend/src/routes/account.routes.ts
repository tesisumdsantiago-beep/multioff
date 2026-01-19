import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { AccountController } from "../controllers/account.controller";
import { validate } from "../middleware/validate.middleware";
import { createAccountSchema } from "../schemas/account.schema";

const router = Router();
const accountController = new AccountController();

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

router.patch(
  "/accounts/:accountId/toggle-publish",
  authMiddleware,
  accountController.togglePublish.bind(accountController)
);

router.get(
  "/accounts/available",
  accountController.getAvailable.bind(accountController)
);

router.get(
  "/accounts/featured",
  accountController.getFeatured.bind(accountController)
);


router.get(
  "/accounts/:accountId/credentials",
  authMiddleware,
  accountController.getCredentials.bind(accountController)
);

router.delete(
  "/accounts/:accountId",
  authMiddleware,
  accountController.deleteAccount.bind(accountController)
);

export default router;
