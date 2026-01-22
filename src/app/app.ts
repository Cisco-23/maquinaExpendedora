import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VendingMachineDrinkService } from './services/vending-machine-drink.service';
import { VendingMachine } from './components/vending-machine/vending-machine.component';
import { VendingMachineSnackService } from './services/vending-machine-snack.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, VendingMachine],
  templateUrl: './app.html',
})
export class App {
  protected readonly machineDrinkService = inject(VendingMachineDrinkService);
  protected readonly machineSnackService = inject(VendingMachineSnackService);

  protected machineDrink = this.machineDrinkService.getMachineDrink();
  protected machineSnack = this.machineSnackService.getMachineSnack();
}
