import api from "./api";

// ==========================
// PERFIL DE USUARIO
// ==========================

export const getMyProfile = async () => {
  const { data } = await api.get("/protected/profile");
  return data.user;
};

export const deleteMyAccount = async (password: string) => {
  return api.delete("/protected/profile", {
    data: { password },
  });
};

export const changePassword = async (
  currentPassword: string,
  newPassword: string
) => {
  return api.put("/protected/profile/password", {
    currentPassword,
    newPassword,
  });
};

export const updateEmail = async (email: string) => {
  const { data } = await api.put("/protected/profile/email", { email });
  return data;
};
