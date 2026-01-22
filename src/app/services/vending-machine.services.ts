import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CollectedProducts, Product } from '../model/product.model';
import { Machine } from '../model/machine.model';
import { COINS, MACHINES } from '../mock/data-machine';

export abstract class AbstractMachine {
  abstract addCoin(machine: Machine, coin: number): void;

  abstract returnChange(machine: Machine): void;

  abstract selectProduct(machine: Machine, product: Product): void;

  abstract collectProducts(machine: Machine): void;

  abstract getMachinesByIndex(i: number): Machine;

  abstract getProducts(): Observable<Product[]>;

  abstract setProducts(i: number, product: Product[]): void;
}

@Injectable({
  providedIn: 'root',
})
export class VendingMachineService implements AbstractMachine {
  private readonly machines: Machine[] = MACHINES;
  private productsUser: CollectedProducts[] = [];
  private readonly coins: number[] = COINS;

  addCoin(machine: Machine, coin: number) {
    if (!machine) {
      throw new Error('No es posible agregar saldo.');
    }
    machine.balance += coin;
  }

  returnChange(machine: Machine) {
    if (!machine) {
      throw new Error('No es posible dar cambio.');
    }
    machine.change = machine.balance;
    machine.balance = 0;
  }

  selectProduct(machine: Machine, product: Product) {
    if (machine.balance < product.price) {
      throw new Error('No tienes saldo suficiente para este producto');
    }

    if (product.stock <= 0) {
      throw new Error('No hay stock de el producto ' + product.name);
    }

    product.stock--;
    machine.balance -= product.price;

    const findProduct = this.productsUser.find(
      (p) => p.name === product.name && p.machine === machine,
    );

    if (findProduct) {
      findProduct.amount++;
    } else {
      this.productsUser.push({ machine: machine, amount: 1, name: product.name });
    }
  }

  collectProducts(machine: Machine) {
    this.productsUser = this.productsUser.filter((p) => p.machine !== machine);
    this.returnChange(machine);
  }

  getBalance(machine: Machine) {
    if (!machine) {
      throw new Error('No es posible obtener el saldo');
    }
    return machine.balance;
  }

  getChange(machine: Machine) {
    if (!machine) {
      throw new Error('No es posible obtener el cambio');
    }
    return machine.change;
  }

  getCoins(): Observable<number[]> {
    return of(this.coins);
  }

  getProductsUser(machine: Machine): Observable<CollectedProducts[]> {
    return of(this.productsUser.filter((p) => p.machine === machine));
  }

  getMachinesByIndex(i: number): Machine {
    return this.machines[i];
  }

  getProducts(): Observable<Product[]> {
    return of([]);
  }

  setProducts(i: number, product: Product[]) {
    const machine = this.getMachinesByIndex(i);
    machine.products = product;
  }
}
