import { Request, Response } from "express";
import {
  subscribeToAccount,
  cancelSubscription,
  getMySubscriptionHistory,
} from "../services/subscription.service";

export class SubscriptionController {
  // ===============================
  // Suscribirse a una cuenta
  // ===============================
  async subscribe(req: Request, res: Response) {
    try {
      const userId = Number((req as any).user.id);
      const { accountId } = req.body;

      const subscription = await subscribeToAccount(
        userId,
        Number(accountId)
      );

      return res.status(201).json(subscription);
    } catch (error: any) {
      return res.status(400).json({
        message: error.message || "Error al suscribirse",
      });
    }
  }

  // ===============================
  // Historial (activas + canceladas)
  // ===============================
  async getHistory(req: Request, res: Response) {
    try {
      const userId = Number((req as any).user.id);

      const history = await getMySubscriptionHistory(userId);

      return res.status(200).json(history);
    } catch (error: any) {
      return res.status(400).json({
        message: error.message || "Error al obtener historial",
      });
    }
  }

  // ===============================
  // Cancelar suscripción
  // ===============================
  async cancel(req: Request, res: Response) {
    try {
      const userId = Number((req as any).user.id);
      const subscriptionId = Number(req.params.subscriptionId);

      if (!subscriptionId) {
        return res.status(400).json({
          message: "ID de suscripción inválido",
        });
      }

      const subscription = await cancelSubscription(
        userId,
        subscriptionId
      );

      return res.status(200).json(subscription);
    } catch (error: any) {
      return res.status(400).json({
        message: error.message || "Error al cancelar la suscripción",
      });
    }
  }
}
