import { Observable, of } from 'rxjs';
import { PRODUCTS_DRINKS } from '../mock/data-machine';
import { VendingMachine } from './machine.model';
import { CollectedProducts, Product } from './product.model';

export class VendingMachineDrink implements VendingMachine {
  products: Product[] = PRODUCTS_DRINKS;
  collectedProducts: CollectedProducts[] = [];

  name: string = 'Drink Machine';
  balance: number = 0;
  change: number = 0;

  getProducts(): Observable<Product[]> {
    return of(this.products);
  }
}
