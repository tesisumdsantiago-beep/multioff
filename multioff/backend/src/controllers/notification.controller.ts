import { Request, Response } from "express";
import { notificationService } from "../services/notification.service";

export const getMyNotifications = async (req: Request, res: Response) => {
  const userId = Number((req as any).user.id);

  const notifications = await notificationService.getByUser(userId);
  return res.json(notifications);
};

export const markNotificationAsRead = async (
  req: Request,
  res: Response
) => {
  const userId = Number((req as any).user.id);
  const id = Number(req.params.id);

  await notificationService.markAsRead(userId, id);
  return res.json({ ok: true });
};

export const markAllNotificationsAsRead = async (
  req: Request,
  res: Response
) => {
  const userId = Number((req as any).user.id);

  await notificationService.markAllAsRead(userId);
  return res.json({ ok: true });
};
