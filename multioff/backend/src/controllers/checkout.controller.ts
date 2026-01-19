import { Request, Response } from "express";
import { checkoutAccount } from "../services/checkout.service";

export const checkoutController = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { accountId, paymentMethodId } = req.body;

    const result = await checkoutAccount(
      userId,
      Number(accountId),
      Number(paymentMethodId)
    );

    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
