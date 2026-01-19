import { Request, Response } from "express";
import { WalletService } from "../services/wallet.service";

export class WalletController {
  // ===============================
  // GET /wallet
  // ===============================
  async getWallet(req: Request, res: Response) {
    try {
      const userId = Number((req as any).user.id);

      const wallet = await WalletService.getWalletByUserId(userId);
      const balance = WalletService.calculateBalance(wallet.transactions);

      return res.json({
        walletId: wallet.id,
        balance,
        transactions: wallet.transactions,
      });
    } catch (error: any) {
      return res.status(400).json({
        message: error.message || "Error al obtener la billetera",
      });
    }
  }

  // ===============================
  // GET /wallet/balance
  // ===============================
  async getBalance(req: Request, res: Response) {
    try {
      const userId = Number((req as any).user.id);
      const balance = await WalletService.getBalanceByUserId(userId);

      return res.json(balance);
    } catch (error: any) {
      return res.status(400).json({
        message: error.message || "Error al obtener el balance",
      });
    }
  }

  // ===============================
  // GET /wallet/transactions
  // ===============================
  async getTransactions(req: Request, res: Response) {
    try {
      const userId = Number((req as any).user.id);
      const wallet = await WalletService.getWalletByUserId(userId);

      return res.json(wallet.transactions);
    } catch (error: any) {
      return res.status(400).json({
        message: error.message || "Error al obtener transacciones",
      });
    }
  }
}
