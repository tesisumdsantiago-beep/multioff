import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { getMyTransactionsController } from "../controllers/transaction.controller";

const router = Router();

router.get("/", authMiddleware, getMyTransactionsController);

export default router;
