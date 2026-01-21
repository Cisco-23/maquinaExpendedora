import { Injectable } from '@angular/core';
import { VendingMachineService } from './vending-machine.services';
import { Product } from '../model/product.model';
import { PRODUCTS_DRINKS } from '../mock/data-machine';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VendingMachineDrinkService extends VendingMachineService {
  private productsDrinks: Product[] = PRODUCTS_DRINKS;

  override getProducts(): Observable<Product[]> {
    return of(this.productsDrinks);
  }
}
