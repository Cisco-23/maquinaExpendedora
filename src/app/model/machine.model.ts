import { Product } from './product.model';

export interface Machine {
  name: string;
  balance: number;
  change: number;
  products?: Product[];
}
