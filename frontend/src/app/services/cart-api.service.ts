import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api-config';
import { Cart } from '../models/cart.model';

// Rechtstreekse HTTP-communicatie met de winkelmand-endpoints van de backend (publiek, via
// de "x-cart-token" header). CartService (cart.service.ts) bouwt hierop verder en houdt
// daarnaast de lokale cart-state (BehaviorSubject) bij.
@Injectable({ providedIn: 'root' })
export class CartApiService {
  private baseUrl = `${API_BASE_URL}/cart`;

  constructor(private http: HttpClient) {}

  private cartHeaders(cartToken: string): HttpHeaders {
    return new HttpHeaders({ 'x-cart-token': cartToken });
  }

  getCart(cartToken: string): Observable<Cart> {
    return this.http.get<Cart>(this.baseUrl, { headers: this.cartHeaders(cartToken) });
  }

  addItem(cartToken: string, productId: number, quantity: number): Observable<Cart> {
    return this.http.post<Cart>(
      `${this.baseUrl}/items`,
      { productId, quantity },
      { headers: this.cartHeaders(cartToken) },
    );
  }

  updateItem(cartToken: string, itemId: number, quantity: number): Observable<Cart> {
    return this.http.put<Cart>(
      `${this.baseUrl}/items/${itemId}`,
      { quantity },
      { headers: this.cartHeaders(cartToken) },
    );
  }

  removeItem(cartToken: string, itemId: number): Observable<Cart> {
    return this.http.delete<Cart>(`${this.baseUrl}/items/${itemId}`, { headers: this.cartHeaders(cartToken) });
  }
}
