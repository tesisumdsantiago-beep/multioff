import api from "./api";
import type { Account } from "../types/account";

export const getMarketplaceAccounts = async (): Promise<Account[]> => {
  const { data } = await api.get<Account[]>("/accounts/marketplace");
  return data;
};
