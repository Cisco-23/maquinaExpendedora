import { Machine } from './machine.model';

export interface Product {
  name: string;
  price: number;
  stock: number;
}

export interface CollectedProducts {
  machine: Machine;
  name: string;
  amount: number;
}
