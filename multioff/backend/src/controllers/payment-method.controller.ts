import { Request, Response } from "express";
import {
  getMyPaymentMethods,
  createPaymentMethod,
  deletePaymentMethod,
} from "../services/payment-method.service";

export class PaymentMethodController {
  // ===============================
  // GET 
  // ===============================
  async getMyMethods(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const methods = await getMyPaymentMethods(userId);
      res.json(methods);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  // ===============================
  // POST 
  // ===============================
  async create(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const method = await createPaymentMethod(userId, req.body);
      res.status(201).json(method);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  // ===============================
  // DELETE 
  // ===============================
  async delete(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const id = Number(req.params.id);
      await deletePaymentMethod(userId, id);
      res.json({ message: "Método eliminado correctamente" });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
