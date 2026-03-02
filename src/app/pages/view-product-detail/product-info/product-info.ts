import { Component, inject, input, output, signal } from '@angular/core';
import { Product } from '../../../models/products';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { StockStatus } from '../stock-status/stock-status';
import { QtySelector } from '../../../components/qty-selector/qty-selector';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { EcommerceStore } from '../../../ecommerce.store';
import { ToggleWishlistButton } from '../../../components/toggle-wishlist-buttons.ts/toggle-wishlist-button';
import { StarRating } from '../../../components/star-rating/star-rating';

@Component({
  selector: 'app-product-info',
  imports: [
    TitleCasePipe,
    CurrencyPipe,
    StockStatus,
    QtySelector,
    MatButtonModule,
    MatIcon,
    ToggleWishlistButton,
    MatIconModule,
    StarRating,
  ],
  template: `
    <div class="text-xs rounded-xl bg-gray-100 px-2 py-1 w-fit mb-2">
      {{ product().category | titlecase }}
    </div>
    <h1 class="text-2xl font-extrabold mb-3">{{ product().name }}</h1>
    <app-star-rating class="mb-3" [rating]="product().rating">
      {{ product().reviewCount }}
    </app-star-rating>
    <p class="text-4xl font-extrabold mb-4">{{ product().price | currency }}</p>
    <app-stock-status class="mb-4" [inStock]="product().inStock" />
    <p class="font-semibold mb-2">Description</p>
    <p class="text-gray-600 border-b border-gray-200 pb-4">{{ product().description }}</p>
    <div class="flex items-center gap-2 mb-3 pt-4">
      <span class="font-semibold">Quantity</span>
      <app-qty-selector [qty]="quantity()" (qtyUpdated)="quantity.set($event)" />
    </div>
    <div class="flex gap-4 mb border-b border-gray-200 pb-4">
      <button
        matButton="filled"
        class="flex-1 flex items-center justify-center gap-2"
        (click)="store.addToCart(product(), quantity())"
        [disabled]="!product().inStock"
      >
        <mat-icon>shopping_cart</mat-icon>
        {{ product().inStock ? 'Add to Cart' : 'Out of Stock' }}
      </button>
      <app-toggle-wishlist-button [product]="product()" />
      <button matIconButton="filled">
        <mat-icon>share</mat-icon>
      </button>
    </div>
    <div class="pt-6 flex flex-col gap-2 text-gray-700 text-xs">
      <div class="flex items-center gap-3">
        <mat-icon class="small">local_shipping</mat-icon>
        <span>Free Shipping on orders over $50</span>
      </div>
      <div class="flex items-center gap-3">
        <mat-icon class="small">autorenew</mat-icon>
        <span>30-Day return policy</span>
      </div>
      <div class="flex items-center gap-3">
        <mat-icon class="small">shield</mat-icon>
        <span>Free Shipping</span>
      </div>
    </div>
  `,
  styles: ``,
  host: {
    class: 'block',
  },
})
export class ProductInfo {
  product = input.required<Product>();
  quantity = signal<number>(1);
  store = inject(EcommerceStore);
}
