import { Component, computed, input } from '@angular/core';
import { Product } from '../../../models/products';
import { StarRating } from '../../../components/star-rating/star-rating';

@Component({
  selector: 'app-rating-summary',
  imports: [StarRating],
  template: `<div class="flex items-center gap-8 mb-4 p-4 bg-gray-50 rounded-lg">
    <div class="flex flex-col items-center w-1/2">
      <div class="text-4xl font-bold text-gray-900 mb-1">{{ product().rating }}</div>
      <div class="flex items-center mb-2">
        <app-star-rating [rating]="product().rating" />
      </div>
      <div class="text-sm text-gray-500">Based on{{ totalReviews() }} reviews</div>
    </div>

    <div class="flex-1">
      @for (rating of ratingBreakdown(); track rating.stars) {
        <div class="flex items-center gap-2 mb-2">
          <span class="text-sm w-4">{{ rating.stars }}★</span>
          <div class="mx-2 h-2 bg-gray-200 rounded-full flex-1">
            <div
              class="h-2 bg-yellow-400 rounded-full transition-all duration-300 ease-in-out"
              [style.width.%]="rating.percentage"
            ></div>
          </div>
          <span class="text-sm text-gray-600 w-8 text-right">{{ rating.count }}</span>
        </div>
      }
    </div>
  </div> `,
  styles: ``,
})
export class RatingSummary {
  product = input.required<Product>();

  totalReviews = computed(() => this.product().reviews.length);

  ratingBreakdown = computed(() => {
    const reviews = this.product().reviews;
    const totalReviews = reviews.length;

    if (totalReviews === 0)
      return [5, 4, 3, 2, 1].map((stars) => ({ stars, count: 0, percentage: 0 }));

    const counts = [5, 4, 3, 2, 1].map((stars) => {
      const count = reviews.filter((review) => review.rating === stars).length;
      return { stars, count, percentage: (count / totalReviews) * 100 };
    });

    return counts;
  });
}
