import { Component, computed, inject, input } from '@angular/core';
import { Product } from '../../models/products';
import { MatIconModule } from '@angular/material/icon';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce.store';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-toggle-wishlist-button',
  imports: [MatIconModule, MatIcon, MatButtonModule],
  template: ` <button
    [class]="isInWishlist() ? '!text-red-500' : 'text-gray-400'"
    (click)="toggleWishlist()"
    matIconButton
  >
    <mat-icon>{{ isInWishlist() ? 'favorite' : 'favorite_border' }}</mat-icon>
  </button>`,
  styles: ``,
})
export class ToggleWishlistButton {
  product = input.required<Product>();
  store = inject(EcommerceStore);
  isInWishlist = computed(() => this.store.wishlistItems().find((p) => p.id === this.product().id));

  toggleWishlist() {
    if (this.isInWishlist()) {
      this.store.removeFromWishlist(this.product());
    } else {
      this.store.addToWishlist(this.product());
    }
  }
}
