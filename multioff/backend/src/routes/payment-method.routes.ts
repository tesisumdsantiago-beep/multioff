import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { PaymentMethodController } from "../controllers/payment-method.controller";

const router = Router();
const controller = new PaymentMethodController();

router.get("/", authMiddleware, controller.getMyMethods.bind(controller));
router.post("/", authMiddleware, controller.create.bind(controller));
router.delete("/:id", authMiddleware, controller.delete.bind(controller));

export default router;
