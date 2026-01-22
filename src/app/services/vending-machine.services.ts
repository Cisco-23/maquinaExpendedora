import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../model/product.model';
import { COINS } from '../mock/data-machine';
import { VendingMachine } from '../model/machine.model';

@Injectable({
  providedIn: 'root',
})
export class VendingMachineService {
  private readonly coins: number[] = COINS;

  private machine!: VendingMachine;

  setMachine(machine: VendingMachine) {
    this.machine = machine;
  }

  addCoin(coin: number) {
    this.machine.balance += coin;
  }

  returnChange() {
    this.machine.change = this.machine.balance;
    this.machine.balance = 0;
  }

  selectProduct(product: Product) {
    if (this.machine.balance < product.price) {
      throw new Error('No tienes saldo suficiente para este producto');
    }

    if (product.stock <= 0) {
      throw new Error('No hay stock de el producto ' + product.name);
    }

    product.stock--;
    this.machine.balance -= product.price;

    const findProduct = this.machine.collectedProducts.find((p) => p.name === product.name);

    if (findProduct) {
      findProduct.amount++;
    } else {
      this.machine.collectedProducts.push({ amount: 1, name: product.name });
    }
  }

  collectProducts() {
    this.machine.collectedProducts = [];
    this.returnChange();
  }

  getBalance() {
    return this.machine.balance;
  }

  getChange() {
    return this.machine.change;
  }

  getCoins(): Observable<number[]> {
    return of(this.coins);
  }

  getProducts(): Product[] {
    return this.machine.products;
  }

  getCollectedProducts() {
    return this.machine.collectedProducts;
  }
}
