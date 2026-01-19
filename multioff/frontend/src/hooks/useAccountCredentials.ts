import { useQuery } from "@tanstack/react-query";
import { getAccountCredentials } from "../services/account.service";

export const useAccountCredentials = (
  accountId: number,
  enabled: boolean
) => {
  return useQuery({
    queryKey: ["account-credentials", accountId],
    queryFn: () => getAccountCredentials(accountId),
    enabled,
  });
};
