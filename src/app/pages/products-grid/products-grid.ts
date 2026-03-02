import { Component, computed, inject, input, signal } from '@angular/core';
import { Product } from '../../models/products';
import { ProductCard } from '../../components/product-card/product-card';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListItem, MatNavList } from '@angular/material/list';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TitleCasePipe } from '@angular/common';
import { EcommerceStore } from '../../ecommerce.store';
import { MatIconModule } from '@angular/material/icon';
import { MatIcon } from '@angular/material/icon';
import { ToggleWishlistButton } from '../../components/toggle-wishlist-buttons.ts/toggle-wishlist-button';
import { ResponsiveManager } from '../../services/responsive-manager';

@Component({
  selector: 'app-products',
  imports: [
    ProductCard,
    ToggleWishlistButton,
    MatSidenavModule,
    MatNavList,
    MatListItem,
    RouterLink,
    TitleCasePipe,
    MatIconModule,
  ],
  template: `
    <mat-sidenav-container>
      <mat-sidenav mode="side" opened="true">
        <div class="p-6">
          <h2 class="text-lg text-gray-900">Categories</h2>
          <mat-nav-list>
            @for (cat of categories(); track cat.value) {
              <mat-list-item
                [activated]="cat.value === category()"
                [routerLink]="['/products', cat.value]"
                class="my-2"
              >
                <span
                  matListItemTitle
                  class="font-medium"
                  [class.text-white]="cat.value === category()"
                >
                  {{ cat.label | titlecase }}</span
                >
              </mat-list-item>
            }
          </mat-nav-list>
        </div>
      </mat-sidenav>
      <mat-sidenav-content class="bg-gray-100 p-6 h-full">
        <h1 class="text-2xl font-bold text-gray-900 mb-1">{{ category() | titlecase }}</h1>
        <p class="text-base text-gray-600 mb-6">
          {{ store.filteredProducts().length }} products found
        </p>
        <div class="responsive-grid">
          @for (product of store.filteredProducts(); track product.id) {
            <app-product-card [product]="product">
              <app-toggle-wishlist-button
                class="!absolute z-10 top-3 right-3 w-10 h-10 rounded-full !bg-white border-0 shadow-md flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 hover:shadow-lg"
                [product]="product"
                [style.viewTransitionName]="'wishlist-button-' + product.id"
              />
            </app-product-card>
          } @empty {
            <div class="text-center text-gray-500">No products found</div>
          }
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: ``,
})
export default class ProductsGrid {
  categoryName = input<string | undefined>('all');
  searchFromRoute = input<string | undefined>('');
  store = inject(EcommerceStore);
  responsiveManager = inject(ResponsiveManager);
  category = input<string>('all');

  private route = inject(ActivatedRoute);
  searchFromQuery = toSignal(
    this.route.queryParams.pipe(map((p) => (p['search'] as string) ?? '')),
    { initialValue: '' },
  );

  productsQueryParams = computed(() => ({
    category: this.category() ?? 'all',
    searchTerm: this.searchFromRoute() ?? this.searchFromQuery() ?? '',
  }));

  constructor() {
    this.store.setParams(toObservable(this.productsQueryParams));
    this.store.setProductsListSeoTags(this.categoryName());
  }

  categories = signal<{ label: string; value: string }[]>([
    { label: 'All', value: 'all' },
    { label: 'Electronics', value: 'electronics' },
    { label: 'Wearables', value: 'wearables' },
    { label: 'Furniture', value: 'furniture' },
    { label: 'Lifestyle', value: 'lifestyle' },
  ]);
}
