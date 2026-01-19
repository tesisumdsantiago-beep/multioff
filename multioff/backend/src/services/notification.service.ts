import { prisma } from "../prisma/client";
import { NotificationType } from "@prisma/client";

interface CreateNotificationInput {
  userId: number;
  type: NotificationType;
  title: string;
  message: string;
}

export const notificationService = {
  async create(data: CreateNotificationInput) {
    return prisma.notification.create({
      data,
    });
  },

  async getByUser(userId: number) {
    return prisma.notification.findMany({
      where: {
        userId,
        
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 50,
    });
  },

  async markAsRead(userId: number, notificationId: number) {
    return prisma.notification.updateMany({
      where: {
        id: notificationId,
        userId,
      },
      data: {
        read: true,
      },
    });
  },

  async markAllAsRead(userId: number) {
    return prisma.notification.updateMany({
      where: {
        userId,
        read: false,
      },
      data: {
        read: true,
      },
    });
  },
};
