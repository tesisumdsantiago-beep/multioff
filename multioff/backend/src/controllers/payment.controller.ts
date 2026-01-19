import { Request, Response } from "express";
import {
  createPaymentIntent,
  confirmPaymentIntent,
} from "../services/payment.service";

export class PaymentController {
  // ===============================
  // Crear intento de pago
  // ===============================
  async createIntent(req: Request, res: Response) {
    try {
      const userId = Number((req as any).user.id);
      const { accountId, method } = req.body;

      const intent = await createPaymentIntent({
        userId,
        accountId,
        method,
      });

      return res.status(201).json(intent);
    } catch (error: any) {
      return res.status(400).json({
        message: error.message || "Error al crear intento de pago",
      });
    }
  }

  // ===============================
  // Confirmar pago (simulado)
  // ===============================
  async confirmIntent(req: Request, res: Response) {
    try {
      const intentId = Number(req.params.id);
      const { success } = req.body;

      const result = await confirmPaymentIntent(intentId, success);

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({
        message: error.message || "Error al confirmar el pago",
      });
    }
  }
}
