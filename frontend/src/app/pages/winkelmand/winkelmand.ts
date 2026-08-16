import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart.model';

@Component({
  selector: 'app-winkelmand',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './winkelmand.html',
  styleUrl: './winkelmand.css',
})
export class WinkelmandComponent {
  // Id van het cart-item dat op dit moment aangepast/verwijderd wordt (voor een kleine
  // laad-status per rij, zodat je niet twee keer snel na elkaar op dezelfde knop kan klikken)
  busyItemId: number | null = null;
  errorMessage: string | null = null;

  constructor(public cart: CartService) {}

  subtotal(items: CartItem[] | undefined): number {
    if (!items) return 0;
    return items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);
  }

  increase(item: CartItem): void {
    this.changeQuantity(item, item.quantity + 1);
  }

  decrease(item: CartItem): void {
    if (item.quantity <= 1) {
      this.remove(item);
      return;
    }
    this.changeQuantity(item, item.quantity - 1);
  }

  private changeQuantity(item: CartItem, quantity: number): void {
    this.errorMessage = null;
    this.busyItemId = item.id;
    this.cart.updateItemQuantity(item.id, quantity).subscribe({
      next: () => (this.busyItemId = null),
      error: () => {
        this.busyItemId = null;
        this.errorMessage = 'Aanpassen van de hoeveelheid is niet gelukt. Probeer het opnieuw.';
      },
    });
  }

  remove(item: CartItem): void {
    this.errorMessage = null;
    this.busyItemId = item.id;
    this.cart.removeItem(item.id).subscribe({
      next: () => (this.busyItemId = null),
      error: () => {
        this.busyItemId = null;
        this.errorMessage = 'Verwijderen is niet gelukt. Probeer het opnieuw.';
      },
    });
  }
}
