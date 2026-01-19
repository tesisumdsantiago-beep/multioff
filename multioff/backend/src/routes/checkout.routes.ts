import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { checkoutController } from "../controllers/checkout.controller";

const router = Router();

router.post("/", authMiddleware, checkoutController);

export default router;
