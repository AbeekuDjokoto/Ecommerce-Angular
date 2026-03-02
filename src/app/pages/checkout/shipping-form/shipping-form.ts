import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ViewPanel } from '../../../directives/view-panel';
import { MatIcon, MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-shipping-form',
  imports: [MatFormFieldModule, MatInputModule, ViewPanel, MatIconModule, MatIcon],
  template: `
    <div appViewPanel>
      <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
        <mat-icon>location_shipping</mat-icon>
        Shipping Information
      </h2>
      <form class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <mat-form-field>
          <input matInput type="text" placeholder="First Name" />
        </mat-form-field>
        <mat-form-field>
          <input matInput type="text" placeholder="Last Name" />
        </mat-form-field>
        <mat-form-field class="col-span-2">
          <textarea matInput type="text" placeholder="Address"></textarea>
        </mat-form-field>
        <mat-form-field>
          <input matInput type="text" placeholder="City" />
        </mat-form-field>
        <mat-form-field>
          <input matInput type="text" placeholder="State" />
        </mat-form-field>
        <mat-form-field class="col-span-2">
          <input matInput type="text" placeholder="Zip Code" />
        </mat-form-field>
      </form>
    </div>
  `,
  styles: ``,
})
export class ShippingForm {}
