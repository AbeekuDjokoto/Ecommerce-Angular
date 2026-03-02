import { Component, effect, inject, signal } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { HeaderActions } from '../header-actions/header-actions';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [
    MatToolbarModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    HeaderActions,
    RouterLink,
    FormsModule,
  ],
  template: `
    <mat-toolbar class="w-full elevated py-2">
      <div class="max-w-[1200px] mx-auto w-full flex justify-between items-center gap-4">
        <a routerLink="/products/all" class="font-semibold text-inherit no-underline">
          Modern Store
        </a>
        <form class="flex-1 max-w-md" (ngSubmit)="onSearch()">
          <mat-form-field class="w-full" subscriptSizing="dynamic">
            <mat-icon matPrefix>search</mat-icon>
            <input
              matInput
              type="search"
              placeholder="Search products..."
              [ngModel]="searchQuery()"
              (ngModelChange)="searchQuery.set($event)"
              name="search"
            />
          </mat-form-field>
        </form>
        <app-header-actions />
      </div>
    </mat-toolbar>
  `,
  styles: ``,
})
export class Header {
  route = inject(ActivatedRoute);
  router = inject(Router);

  searchFromUrl = toSignal(
    this.route.queryParams.pipe(map((p) => (p['search'] as string) ?? '')),
    { initialValue: '' },
  );
  searchQuery = signal('');

  constructor() {
    effect(() => this.searchQuery.set(this.searchFromUrl()));
  }

  onSearch() {
    const q = this.searchQuery().trim();
    const category = this.router.url.match(/\/products\/([^/?#]+)/)?.[1] ?? 'all';
    this.router.navigate(['/products', category], {
      queryParams: { search: q || null },
      queryParamsHandling: 'merge',
    });
  }
}
