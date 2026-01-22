import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VendingMachineComponent } from './components/vending-machine/vending-machine.component';
import { VendingMachineDrink } from './model/vending-machine-drink';
import { VendingMachineSnack } from './model/vending-machine-snack';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, VendingMachineComponent],
  templateUrl: './app.html',
})
export class App {
  protected readonly machineDrink = new VendingMachineDrink();
  protected readonly machineSnack = new VendingMachineSnack();
}
