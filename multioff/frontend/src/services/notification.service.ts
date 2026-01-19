import api from "./api";

export const notificationService = {
  getMyNotifications: async () => {
    const { data } = await api.get("/notifications");
    return data;
  },

  markAsRead: async (id: number) => {
    await api.post(`/notifications/${id}/read`);
  },

  markAllAsRead: async () => {
    await api.post("/notifications/read-all");
  },
};
