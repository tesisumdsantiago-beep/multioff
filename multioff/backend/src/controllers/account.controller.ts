import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config/config";

import {
  publishAccount,
  getMarketplaceAccounts,
  getMyAccounts,
  togglePublishAccount,
  getFeaturedAccounts,
  getAvailableAccounts,
  deleteAccount,
  getAccountCredentials,
} from "../services/account.service";

export class AccountController {
  // ==========================
  // Crear cuenta
  // ==========================
  async createAccount(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const account = await publishAccount(req.body, userId);

      return res.status(201).json({
        message: "Cuenta creada correctamente",
        account,
      });
    } catch (error: any) {
      console.error("❌ ERROR AL CREAR CUENTA:", error.message);
      if (
        error.message === "Ya publicaste esta cuenta anteriormente." ||
        error.message === "Esta cuenta ya fue publicada por otro usuario."
      ) {
        return res.status(409).json({
          message: error.message,
        });
      }

      if (error.message === "Cuenta en revisión") {
        return res.status(403).json({
          message:
            "Esta cuenta está en revisión y no puede publicarse en este momento.",
        });
      }

      // ❌ Fallback
      return res.status(400).json({
        message: error.message || "No se pudo publicar la cuenta.",
      });
    }
  }

  // ==========================
  // Mis cuentas
  // ==========================
  async getMyAccounts(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const accounts = await getMyAccounts(userId);
      res.json(accounts);
    } catch (error) {
      res.status(500).json({ message: "Error interno" });
    }
  }

// ==========================
// Marketplace (PÚBLICO)
// ==========================
async getMarketplace(req: Request, res: Response) {
  try {
    let userId: number | undefined;

    const authHeader = req.headers.authorization;
    if (authHeader) {
      try {
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, config.jwtSecret) as { id: number };
        userId = decoded.id;
      } catch {
        // token inválido → marketplace público
      }
    }

    const accounts = await getMarketplaceAccounts(userId);
    res.json(accounts);
  } catch {
    res.status(500).json({ message: "Error interno" });
  }
}


  // ==========================
  // Publicar / ocultar
  // ==========================
  async togglePublish(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const accountId = Number(req.params.accountId);
      const updated = await togglePublishAccount(accountId, userId);
      res.json(updated);
    } catch (error: any) {
      res.status(403).json({ message: error.message });
    }
  }

  // ==========================
  // Destacadas
  // ==========================
  async getFeatured(req: Request, res: Response) {
    try {
      const accounts = await getFeaturedAccounts();
      res.json(accounts);
    } catch {
      res.status(500).json({ message: "Error interno" });
    }
  }

  // ==========================
  // Disponibles
  // ==========================
  async getAvailable(req: Request, res: Response) {
    try {
      let userId: number | undefined;

      const authHeader = req.headers.authorization;
      if (authHeader) {
        try {
          const token = authHeader.split(" ")[1];
          const decoded = jwt.verify(token, config.jwtSecret) as { id: number };
          userId = decoded.id;
        } catch {}
      }

      const accounts = await getAvailableAccounts(userId);
      res.json(accounts);
    } catch {
      res.status(500).json({ message: "Error interno" });
    }
  }

  // ==========================
  // Ver credenciales
  // ==========================
  async getCredentials(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const accountId = Number(req.params.accountId);
      const credentials = await getAccountCredentials(accountId, userId);
      res.json(credentials);
    } catch (error: any) {
      res.status(403).json({ message: error.message });
    }
  }

  // ==========================
  // Eliminar cuenta
  // ==========================
  async deleteAccount(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const accountId = Number(req.params.accountId);
      await deleteAccount(accountId, userId);
      res.json({ message: "Cuenta eliminada correctamente" });
    } catch (error: any) {
      res.status(403).json({ message: error.message });
    }
  }
}
