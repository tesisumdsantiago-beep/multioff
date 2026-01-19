import api from "./api";

export const deleteMyAccount = async (password: string) => {
  return api.delete("/profile", {
    data: { password },
  });
};

export const changePassword = async (
  currentPassword: string,
  newPassword: string
) => {
  return api.put("/profile/password", {
    currentPassword,
    newPassword,
  });
};

export const updateEmail = async (email: string) => {
  const { data } = await api.put("/profile/email", { email });
  return data;
};
