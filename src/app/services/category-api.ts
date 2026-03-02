import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CategoryApi {
  private categories = ['all', 'electronics', 'wearables', 'furniture', 'lifestyle'];

  getCategories() {
    return this.categories;
  }
}
