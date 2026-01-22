import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { Product } from '../../model/product.model';
import { Button, ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { VendingMachineService } from '../../services/vending-machine.services';
import { VendingMachine } from '../../model/machine.model';

@Component({
  selector: 'app-vending-machine',
  standalone: true,
  imports: [CommonModule, Button, TableModule, ButtonModule, CardModule],
  templateUrl: './vending-machine.component.html',
})
export class VendingMachineComponent implements OnInit {
  @Input() machine!: VendingMachine;

  private readonly service = inject(VendingMachineService);

  coins = signal<number[]>([]);
  products = signal<Product[]>([]);

  ngOnInit(): void {
    this.loadCoins();
    this.loadProducts();
  }

  loadCoins() {
    this.service.getCoins().subscribe((c) => {
      this.coins.set(c);
    });
  }

  loadProducts() {
    this.products.set(this.service.getProducts(this.machine));
  }

  productsUsers() {
    return this.service.getCollectedProducts(this.machine);
  }

  addCoin(coin: number) {
    this.service.addCoin(this.machine, coin);
  }

  selectProduct(product: Product) {
    this.service.selectProduct(this.machine, product);
  }

  returnChange() {
    this.service.returnChange(this.machine);
  }

  collectProduct() {
    this.service.collectProducts(this.machine);
  }

  getBalance() {
    return this.service.getBalance(this.machine);
  }

  getChange() {
    return this.service.getChange(this.machine);
  }
}
