import { Injectable } from '@angular/core';
import { VendingMachineService } from './vending-machine.services';
import { Product } from '../model/product.model';
import { PRODUCTS_SNACKS } from '../mock/data-machine';
import { Observable, of } from 'rxjs';
import { Machine } from '../model/machine.model';

@Injectable({
  providedIn: 'root',
})
export class VendingMachineSnackService extends VendingMachineService {
  private productsSnacks: Product[] = PRODUCTS_SNACKS;
  private machine = this.getMachinesByIndex(1);

  override getProducts(): Observable<Product[]> {
    return of(this.productsSnacks);
  }

  getMachineSnack(): Machine {
    const machine = this.getMachinesByIndex(1);
    machine.products = this.productsSnacks;
    return machine;
  }
}
