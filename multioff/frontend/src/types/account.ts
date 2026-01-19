export interface Game {
  id: number;
  name: string;
  background_image?: string | null;
}

export interface Subscription {
  id: number;
  userId: number;
}

export interface Account {
  id: number;
  title: string;
  platform: string;
  console: string;
  price: number;

  games: Game[];
  owner?: {
    username: string;
  };

  subscriptions?: Subscription[];
}
