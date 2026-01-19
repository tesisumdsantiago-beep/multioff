import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import type { ProfileResponse } from "../types/api";
import type { User } from "../types/user";

export const useProfileQuery = () => {
  return useQuery<User>({
    queryKey: ["profile"],
    queryFn: async () => {
      const { data } = await api.get<ProfileResponse>("/profile");
      return data.user;
    },
    // PROTECCIÓN SSR / BUILD
    enabled:
      typeof window !== "undefined" &&
      !!localStorage.getItem("token"),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
};
