import api from "./api";

export const register = async (
  username: string,
  email: string,
  password: string
) => {
  return api.post("/auth/register", { username, email, password });
};

export const login = async (email: string, password: string) => {
  return api.post("/auth/login", { email, password });
};

export const verifyToken = async (): Promise<boolean> => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    return false;
  }

  try {
    await api.get('/profile');
    return true;
  } catch (error) {
    console.error('Error verificando token:', error);
    return false;
  }
};