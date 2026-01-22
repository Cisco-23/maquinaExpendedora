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
    this.service.setMachine(this.machine);
    this.loadCoins();
    this.loadProducts();
  }

  loadCoins() {
    this.service.getCoins().subscribe((c) => {
      this.coins.set(c);
    });
  }

  loadProducts() {
    this.products.set(this.service.getProducts());
  }

  productsUsers() {
    return this.service.getCollectedProducts();
  }

  addCoin(coin: number) {
    this.service.addCoin(coin);
  }

  selectProduct(product: Product) {
    this.service.selectProduct(product);
  }

  returnChange() {
    this.service.returnChange();
  }

  collectProduct() {
    this.service.collectProducts();
  }

  getBalance() {
    return this.service.getBalance();
  }

  getChange() {
    return this.service.getChange();
  }
}
