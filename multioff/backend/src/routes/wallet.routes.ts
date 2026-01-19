import { Router } from "express";
import { WalletController } from "../controllers/wallet.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();
const controller = new WalletController();

router.use(authMiddleware);

router.get("/wallet", controller.getWallet.bind(controller));
router.get("/wallet/balance", controller.getBalance.bind(controller));
router.get("/wallet/transactions", controller.getTransactions.bind(controller));

export default router;
