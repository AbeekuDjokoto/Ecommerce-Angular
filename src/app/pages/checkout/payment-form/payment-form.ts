import { Component } from '@angular/core';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { ViewPanel } from '../../../directives/view-panel';
import { MatRadioGroup } from '@angular/material/radio';
import { MatRadioButton } from '@angular/material/radio';

@Component({
  selector: 'app-payment-form',
  imports: [ViewPanel, MatIconModule, MatIcon, MatRadioGroup, MatRadioButton],
  template: `
    <div appViewPanel>
      <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
        <mat-icon>payment</mat-icon>
        Payment Options
      </h2>
      <div>
        <mat-radio-group [value]="'stripe'">
          <mat-radio-button value="stripe">
            <img src="stripe-logo.png" alt="Stripe" class="h-6" />
          </mat-radio-button>
          <!-- <mat-radio-button value="paypal">
            <img src="assets/images/paypal.png" alt="PayPal" class="h-6" />
          </mat-radio-button> -->
        </mat-radio-group>
      </div>
    </div>
  `,
  styles: ``,
})
export class PaymentForm {}
