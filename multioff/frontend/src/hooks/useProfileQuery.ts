import { useQuery } from "@tanstack/react-query";
import type { User } from "../types/user";
import { getMyProfile } from "../services/user.service";

export const useProfileQuery = () => {
  return useQuery<User>({
    queryKey: ["profile"],
    queryFn: getMyProfile,
    enabled:
      typeof window !== "undefined" &&
      !!localStorage.getItem("token"),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
};
