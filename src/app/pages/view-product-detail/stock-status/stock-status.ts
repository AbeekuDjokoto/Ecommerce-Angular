import { Component, input } from '@angular/core';
import { MatIcon, MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-stock-status',
  imports: [MatIconModule, MatIcon],
  template: `@if (inStock()) {
      <div
        class="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-3 bg-white w-full"
      >
        <mat-icon>check_circle</mat-icon>
        <span class="text-xs text-gray-800">In Stock and ready to help</span>
      </div>
    } @else {
      <div
        class="flex items-center gap-2 border border-red-700 rounded-lg px-3 bg-white w-full danger"
      >
        <mat-icon class="small">warning</mat-icon>
        <span class="text-xs"
          >This item is currently out of stock. And it to your wishlist to be notified when its
          available again.</span
        >
      </div>
    }`,
  styles: ``,
})
export class StockStatus {
  inStock = input.required<boolean>();
}
