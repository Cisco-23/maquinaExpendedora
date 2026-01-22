import { CollectedProducts, Product } from './product.model';

export interface VendingMachine {
  name: string;
  balance: number;
  change: number;
  products: Product[];
  collectedProducts: CollectedProducts[];
}
