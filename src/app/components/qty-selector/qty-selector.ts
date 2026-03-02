import { Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-qty-selector',
  imports: [MatIconModule, MatIcon],
  template: `
    <div class="flex items-center gap-3">
      <div class="inline-flex items-center">
        <button
          matIconButton
          (click)="qtyUpdated.emit(qty() - 1)"
          [disabled]="qty() === 1"
        >
          <mat-icon>remove</mat-icon>
        </button>
        <div class="px-3">{{ qty() }}</div>
        <button matIconButton (click)="qtyUpdated.emit(qty() + 1)">
          <mat-icon>add</mat-icon>
        </button>
      </div>
    </div>
  `,
  styles: ``,
})
export class QtySelector {
  qty = input(0);
  qtyUpdated = output<number>();
}
