import { Component, computed, inject } from '@angular/core';
import { EcommerceStore } from '../../ecommerce.store';
import { ViewPanel } from '../../directives/view-panel';

@Component({
  selector: 'app-summarize-order',
  imports: [ViewPanel],
  template: `
    <div appViewPanel>
      <h2 class="text-2xl font-bold mb-4">Order Summary</h2>

      <div class="space-y-2 pb-4">
        <ng-content select="[checkoutItems]" />
      </div>

      <div class="space-y-3 text-lg pt-4 border-t">
        <div class="flex justify-between">
          <span>Subtotal</span>
          <span>\${{ subtotal() }}</span>
        </div>
        <div class="flex justify-between">
          <span>Tax</span>
          <span>\${{ tax() }}</span>
        </div>
        <div class="flex justify-between border-t pt-3 font-bold text-lg">
          <span>Total</span>
          <span>\${{ total() }}</span>
        </div>
      </div>

      <ng-content select="[actionButtons]" />
    </div>
  `,
  styles: ``,
})
export class SummarizeOrder {
  store = inject(EcommerceStore);

  subtotal = computed(() => {
    return this.store
      .cartItems()
      .reduce((acc, item) => acc + item.product.price * item.quantity, 0)
      .toFixed(2);
  });

  tax = computed(() => {
    return (Number(this.subtotal()) * 0.05).toFixed(2);
  });

  total = computed(() => {
    return (Number(this.subtotal()) + Number(this.tax())).toFixed(2);
  });
}
