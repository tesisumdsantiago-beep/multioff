import { Router } from "express";
import { EscrowController } from "../controllers/escrow.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();
const controller = new EscrowController();


router.use(authMiddleware);


router.post("/escrow/:id/confirm", controller.confirm.bind(controller));


router.post("/escrow/:id/dispute", controller.dispute.bind(controller));

export default router;
