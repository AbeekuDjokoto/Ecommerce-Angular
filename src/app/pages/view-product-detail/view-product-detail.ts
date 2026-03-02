import { Component, computed, effect, inject, input } from '@angular/core';
import { EcommerceStore } from '../../ecommerce.store';
import { BackButton } from '../../components/back-button/back-button';
import { ProductInfo } from './product-info/product-info';
import { ViewReviews } from './view-reviews/view-reviews';
import { Router } from 'express';

@Component({
  selector: 'app-view-product-detail',
  imports: [BackButton, ProductInfo, ViewReviews],
  template: `
    <div class="mx-auto max-w-[1200px] py-6">
      <app-back-button class="mb-6" (click)="goBack()"> Continue Shopping </app-back-button>
      @if (store.selectedProduct(); as product) {
        <div class="flex gap-8 mb-8">
          <img
            [src]="product.imageUrl"
            [alt]="product.name"
            class="w-[500px] h-[500px] object-cover rounded-lg"
            [style.viewTransitionName]="'product-image-' + product.id"
          />
          <div class="flex-1">
            <app-product-info [product]="product" />
          </div>
        </div>

        <app-view-reviews [product]="product" />
      }
    </div>
  `,
  styles: ``,
})
export default class ViewProductDetails {
  productId = input.required<string>();
  store = inject(EcommerceStore);
  router = inject(Router);

  constructor() {
    this.store.setProductId(this.productId);
    this.store.setProductSeoTags(this.store.selectedProduct);
  }

  goBack() {
    this.router.navigate(['/products', this.store.category()], {
      queryParams: this.store.searchTerm() ? { search: this.store.searchTerm() } : {},
    });
  }
}
