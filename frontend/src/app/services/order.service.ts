import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api-config';
import { Order, OrderStatus, CreateOrderData } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private baseUrl = `${API_BASE_URL}/orders`;

  constructor(private http: HttpClient) {}

  // Plaatst een bestelling o.b.v. de huidige (evt. niet-ingelogde) winkelmand.
  createOrder(cartToken: string, data: CreateOrderData): Observable<Order> {
    return this.http.post<Order>(this.baseUrl, data, {
      headers: new HttpHeaders({ 'x-cart-token': cartToken }),
    });
  }

  // Vereist login — de auth interceptor voegt automatisch de Bearer-token toe, de backend
  // haalt de eigen bestellingen op via het Auth0-ID in dat token.
  getMyOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}/my`);
  }

  // ── Admin ────────────────────────────────────────────────────────────
  getAllOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.baseUrl);
  }

  updateOrderStatus(id: number, status: OrderStatus): Observable<Order> {
    return this.http.put<Order>(`${this.baseUrl}/${id}/status`, { status });
  }

  deleteOrder(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
