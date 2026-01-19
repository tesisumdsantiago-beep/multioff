import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

/* ============================
   LOGIN
============================ */
export const useLoginMutation = () => {
  const queryClient = useQueryClient();
  const { login } = useAuth();

  return useMutation({
    mutationFn: async (credentials: {
      email: string;
      password: string;
    }) => {
      const res = await api.post("/auth/login", credentials);
      return res.data;
    },
    onSuccess: (data) => {
      if (!data?.token) {
        throw new Error("Token inválido");
      }
      login(data.token);
      queryClient.invalidateQueries();
    },
  });
};

/* ============================
   REGISTER
============================ */
export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  termsAccepted: boolean;
}

export const useRegisterMutation = () => {
  return useMutation({
    mutationFn: async (credentials: RegisterPayload) => {
      const res = await api.post("/auth/register", credentials);
      return res.data;
    },
  });
};
