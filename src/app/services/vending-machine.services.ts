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

  addCoin(machine: VendingMachine, coin: number) {
    machine.balance += coin;
  }

  returnChange(machine: VendingMachine) {
    machine.change = machine.balance;
    machine.balance = 0;
  }

  selectProduct(machine: VendingMachine, product: Product) {
    if (machine.balance < product.price) {
      throw new Error('No tienes saldo suficiente para este producto');
    }

    if (product.stock <= 0) {
      throw new Error('No hay stock de el producto ' + product.name);
    }

    product.stock--;
    machine.balance -= product.price;
    const findProduct = machine.collectedProducts.find((p) => p.name === product.name);

    if (findProduct) {
      findProduct.amount++;
    } else {
      machine.collectedProducts.push({ amount: 1, name: product.name });
    }
  }

  collectProducts(machine: VendingMachine) {
    machine.collectedProducts = [];
    this.returnChange(machine);
  }

  getBalance(machine: VendingMachine) {
    return machine.balance;
  }

  getChange(machine: VendingMachine) {
    return machine.change;
  }

  getCoins(): Observable<number[]> {
    return of(this.coins);
  }

  getProducts(machine: VendingMachine): Product[] {
    return machine.products;
  }

  getCollectedProducts(machine: VendingMachine) {
    return machine.collectedProducts;
  }
}
