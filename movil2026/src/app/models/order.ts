import { CartItem } from './cart-item';

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  items: CartItem[];
  total: number;
  createdAt: any;
}

