import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CollectedProducts, Product } from '../../model/product.model';
import { Machine } from '../../model/machine.model';
import { Button, ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { VendingMachineService } from '../../services/vending-machine.services';

@Component({
  selector: 'app-vending-machine',
  standalone: true,
  imports: [CommonModule, Button, TableModule, ButtonModule, CardModule],
  templateUrl: './vending-machine.component.html',
})
export class VendingMachine implements OnInit {
  protected readonly machineService = inject(VendingMachineService);

  @Input() machine!: Machine;
  @Input() service!: VendingMachineService;

  coins = signal<number[]>([]);
  productsUsers = signal<CollectedProducts[]>([]);
  products = signal<Product[]>([]);

  ngOnInit(): void {
    this.loadCoins();
    this.loadProducts();
  }

  loadCoins() {
    this.machineService.getCoins().subscribe((c) => {
      this.coins.set(c);
    });
  }

  loadProducts() {
    this.service.getProducts().subscribe((product) => {
      this.products.set(product);
    });
  }

  loadCollectProducts(machine: Machine) {
    this.machineService.getProductsUser(machine).subscribe((product) => {
      this.productsUsers.set(product);
    });
  }

  addCoin(machine: Machine, coin: number) {
    this.machineService.addCoin(machine, coin);
  }

  selectProduct(machine: Machine, product: Product) {
    this.machineService.selectProduct(machine, product);
    this.loadCollectProducts(machine);
  }

  returnChange(machine: Machine) {
    this.machineService.returnChange(machine);
  }

  collectProduct(machine: Machine) {
    this.machineService.collectProducts(machine);
    this.loadCollectProducts(machine);
  }
}
