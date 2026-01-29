import api from "./api";

export const notificationService = {
  getMyNotifications: async () => {
    const { data } = await api.get("/protected/notifications");
    return data;
  },

  markAsRead: async (id: number) => {
    await api.post(`/protected/notifications/${id}/read`);
  },

  markAllAsRead: async () => {
    await api.post("/protected/notifications/read-all");
  },
};
