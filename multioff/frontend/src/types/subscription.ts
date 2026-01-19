import type { Account } from "./account";

export interface Subscription {
  id: number;
  status: string;
  account: Account;
}
