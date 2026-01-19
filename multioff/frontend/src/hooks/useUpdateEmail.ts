import { useMutation } from "@tanstack/react-query";
import { updateEmail } from "../services/user.service";

export const useUpdateEmail = () => {
  return useMutation({
    mutationFn: updateEmail,
  });
};
