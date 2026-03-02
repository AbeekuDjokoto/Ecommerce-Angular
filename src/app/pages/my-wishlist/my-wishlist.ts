import { Component, inject } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { EcommerceStore } from '../../ecommerce.store';
import { ProductCard } from '../../components/product-card/product-card';
import { MatIconModule } from '@angular/material/icon';
import { MatIcon } from '@angular/material/icon';
import { EmptyWishlist } from './empty-wishlist/empty-wishlist';
import { MatButtonModule } from '@angular/material/button';
import { SeoManager } from '../../services/seo-manager';

@Component({
  selector: 'app-wishlist',
  imports: [BackButton, ProductCard, MatIconModule, MatIcon, EmptyWishlist, MatButtonModule],
  template: `<div class="mx-auto max-w-[1200px] py-6 px-4">
    <app-back-button navigateTo="/products/all">
      <span>Continue Shopping</span>
    </app-back-button>

    @if (store.wishlistItems().length > 0) {
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold">My Wishlist</h1>
        <p class="text-gray-500">You have {{ store.wishlistItemsCount() }} items.</p>
      </div>

      <div class="responsive-grid">
        @for (item of store.wishlistItems(); track item.id) {
          <app-product-card [product]="item">
            <button
              class="!absolute z-10 top-3 right-3 w-10 h-10 rounded-full !bg-white border-0 shadow-md flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 hover:shadow-lg"
              (click)="store.removeFromWishlist(item)"
            >
              <mat-icon>delete</mat-icon>
            </button>
          </app-product-card>
        }
      </div>

      <div class="mt-8 flex justify-center">
        <button matButton="outlined" class="danger" (click)="store.clearWishlist()">
          Clear Wishlist
        </button>
      </div>
    } @else {
      <app-empty-wishlist />
    }
  </div>`,
  styles: ``,
})
export default class MyWishlist {
  store = inject(EcommerceStore);
  seoManager = inject(SeoManager);

  constructor() {
    this.seoManager.updateSeoTags({
      title: 'My Wishlist',
      description: 'View your wishlist items',
    });
  }
}
