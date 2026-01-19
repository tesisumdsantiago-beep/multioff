import { Request, Response } from "express";
import { EscrowService } from "../services/escrow.service";

export class EscrowController {
  // ===============================
  // Confirmar suscripción 
  // ===============================
  async confirm(req: Request, res: Response) {
    try {
      const userId = Number((req as any).user.id);
      const subscriptionId = Number(req.params.id);

      const result = await EscrowService.confirmSubscription(
        userId,
        subscriptionId
      );

      return res.json(result);
    } catch (error: any) {
      return res.status(400).json({
        message: error.message || "Error al confirmar suscripción",
      });
    }
  }

  // ===============================
  // Reportar problema 
  // ===============================
  async dispute(req: Request, res: Response) {
    try {
      const userId = Number((req as any).user.id);
      const subscriptionId = Number(req.params.id);

      const result = await EscrowService.disputeSubscription(
        userId,
        subscriptionId
      );

      return res.json(result);
    } catch (error: any) {
      return res.status(400).json({
        message: error.message || "Error al reportar problema",
      });
    }
  }
}
