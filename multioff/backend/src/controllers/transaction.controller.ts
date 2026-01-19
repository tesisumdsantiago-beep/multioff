import { Request, Response } from "express";
import { getMyTransactions } from "../services/transaction.service";

export const getMyTransactionsController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = (req as any).user.id;
    const transactions = await getMyTransactions(userId);
    res.json(transactions);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
