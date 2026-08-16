import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, map, tap } from 'rxjs';
import { CartApiService } from './cart-api.service';
import { Cart } from '../models/cart.model';

const CART_TOKEN_KEY = 'vitaalbegin_cart_token';

// Genereert een uniek ID zonder afhankelijk te zijn van `crypto.randomUUID()`, die enkel
// beschikbaar is in een secure context (https of localhost). Werkt overal.
function generateCartToken(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return 'cart-' + Date.now() + '-' + Math.random().toString(36).slice(2);
}

// Houdt de winkelmand van de (eventueel niet-ingelogde) bezoeker bij. De backend kent geen
// gebruikers voor de winkelmand zelf — enkel een zelf-gegenereerd token, bewaard in
// localStorage, dat als "x-cart-token" header meegestuurd wordt (zie CartApiService).
@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly cartToken: string;
  private readonly cartSubject = new BehaviorSubject<Cart | null>(null);

  readonly cart$: Observable<Cart | null> = this.cartSubject.asObservable();

  // Totaal aantal stuks in de mand (som van alle quantities), voor het bolletje bij het
  // winkelmandicoontje in de navbar.
  readonly itemCount$: Observable<number> = this.cart$.pipe(
    map((cart) => cart?.items?.reduce((sum, item) => sum + item.quantity, 0) ?? 0),
  );

  constructor(private cartApi: CartApiService) {
    this.cartToken = this.getOrCreateToken();
    this.refresh();
  }

  private getOrCreateToken(): string {
    let token = localStorage.getItem(CART_TOKEN_KEY);
    if (!token) {
      token = generateCartToken();
      localStorage.setItem(CART_TOKEN_KEY, token);
    }
    return token;
  }

  get token(): string {
    return this.cartToken;
  }

  get snapshot(): Cart | null {
    return this.cartSubject.value;
  }

  // Haalt de actuele winkelmand op bij de backend en werkt de lokale state bij.
  refresh(): void {
    this.cartApi.getCart(this.cartToken).subscribe({
      next: (cart) => this.cartSubject.next(cart),
      error: () => {
        // Backend niet bereikbaar of nog geen mand: navbar/pagina's tonen dan gewoon "0 items"
        // in plaats van hier op te breken.
      },
    });
  }

  addItem(productId: number, quantity = 1): Observable<Cart> {
    return this.cartApi
      .addItem(this.cartToken, productId, quantity)
      .pipe(tap((cart) => this.cartSubject.next(cart)));
  }

  updateItemQuantity(itemId: number, quantity: number): Observable<Cart> {
    return this.cartApi
      .updateItem(this.cartToken, itemId, quantity)
      .pipe(tap((cart) => this.cartSubject.next(cart)));
  }

  removeItem(itemId: number): Observable<Cart> {
    return this.cartApi
      .removeItem(this.cartToken, itemId)
      .pipe(tap((cart) => this.cartSubject.next(cart)));
  }

  // Wordt na een geslaagde bestelling aangeroepen: de backend heeft de mand op dat moment al
  // geleegd, dus we hoeven enkel de lokale state meteen mee te laten leeggen (i.p.v. te wachten
  // op een extra GET-call) zodat het winkelmandicoontje meteen "0" toont.
  clearLocal(): void {
    const current = this.cartSubject.value;
    this.cartSubject.next(current ? { ...current, items: [] } : current);
  }
}
