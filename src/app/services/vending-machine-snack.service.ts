import { Injectable } from '@angular/core';
import { VendingMachineService } from './vending-machine.services';
import { Product } from '../model/product.model';
import { PRODUCTS_SNACKS } from '../mock/data-machine';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VendingMachineSnackService extends VendingMachineService {
  private productsSnacks: Product[] = PRODUCTS_SNACKS;

  override getProducts(): Observable<Product[]> {
    return of(this.productsSnacks);
  }
}
