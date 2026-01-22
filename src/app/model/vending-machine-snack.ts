import { CollectedProducts, Product } from '../model/product.model';
import { PRODUCTS_SNACKS } from '../mock/data-machine';
import { Observable, of } from 'rxjs';
import { VendingMachine } from './machine.model';

export class VendingMachineSnack implements VendingMachine {
  products: Product[] = PRODUCTS_SNACKS;
  collectedProducts: CollectedProducts[] = [];

  name: string = 'Snack Machine';
  balance: number = 0;
  change: number = 0;

  getProducts(): Observable<Product[]> {
    return of(this.products);
  }
}
