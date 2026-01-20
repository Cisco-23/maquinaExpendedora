import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from './model/product.model';
import { Machine } from './model/machine.model';
import { VendingMachineDrinkService } from './services/vending-machine-drink.service';
import { VendingMachine } from './components/vending-machine/vending-machine.component';
import { VendingMachineSnackService } from './services/vending-machine-snack.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, VendingMachine],
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected machineDrink = inject(VendingMachineDrinkService);
  protected machineSnack = inject(VendingMachineSnackService);

  productsDrinks = signal<Product[]>([]);
  productsSnacks = signal<Product[]>([]);
  machines = signal<Machine[]>([]);

  ngOnInit(): void {
    this.loadProductsDrink();
    this.loadProductsSnacks();
    this.loadMachines();
  }

  loadProductsDrink() {
    this.machineDrink.getProductsDrinks().subscribe((product) => {
      this.productsDrinks.set(product);
    });
  }

  loadProductsSnacks() {
    this.machineSnack.getProductsSnacks().subscribe((product) => {
      this.productsSnacks.set(product);
    });
  }

  loadMachines() {
    this.machineDrink.getMachines().subscribe((machine) => {
      this.machines.set(machine);
    });
  }
}
