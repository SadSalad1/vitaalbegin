import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  category: string;
  isActive: boolean;
}

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
}

export interface Cart {
  id: number;
  cartToken: string;
  items: CartItem[];
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';

export interface OrderItem {
  id: number;
  product: Product;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  street: string;
  postalCode: string;
  city: string;
  status: OrderStatus;
  totalPrice: number;
  items: OrderItem[];
  createdAt: string;
}

export interface CreateOrderData {
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  street: string;
  postalCode: string;
  city: string;
}

// Laatst gekende adresgegevens van de ingelogde klant (backend vult dit automatisch aan
// bij elke bestelling, zodat het checkout-formulier vooraf ingevuld kan worden)
export interface CustomerProfile {
  phone?: string;
  street?: string;
  postalCode?: string;
  city?: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  private cartHeaders(cartToken: string): HttpHeaders {
    return new HttpHeaders({ 'x-cart-token': cartToken });
  }

  // ── Products (publiek) ──────────────────────────────────────────────
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products`);
  }

  // ── Products (admin) ────────────────────────────────────────────────
  getProductsAdmin(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products/admin`);
  }

  // Uploadt een productafbeelding naar de backend en geeft de bereikbare URL terug
  uploadProductImage(file: File): Observable<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ url: string }>(`${this.baseUrl}/products/upload`, formData);
  }

  createProduct(data: Partial<Product>): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/products`, data);
  }

  updateProduct(id: number, data: Partial<Product>): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/products/${id}`, data);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/products/${id}`);
  }

  // ── Winkelmand (publiek, via x-cart-token header) ───────────────────
  getCart(cartToken: string): Observable<Cart> {
    return this.http.get<Cart>(`${this.baseUrl}/cart`, { headers: this.cartHeaders(cartToken) });
  }

  addCartItem(cartToken: string, productId: number, quantity: number): Observable<Cart> {
    return this.http.post<Cart>(
      `${this.baseUrl}/cart/items`,
      { productId, quantity },
      { headers: this.cartHeaders(cartToken) },
    );
  }

  updateCartItem(cartToken: string, itemId: number, quantity: number): Observable<Cart> {
    return this.http.put<Cart>(
      `${this.baseUrl}/cart/items/${itemId}`,
      { quantity },
      { headers: this.cartHeaders(cartToken) },
    );
  }

  removeCartItem(cartToken: string, itemId: number): Observable<Cart> {
    return this.http.delete<Cart>(`${this.baseUrl}/cart/items/${itemId}`, { headers: this.cartHeaders(cartToken) });
  }

  clearCart(cartToken: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/cart`, { headers: this.cartHeaders(cartToken) });
  }

  // ── Bestellingen ─────────────────────────────────────────────────────
  createOrder(cartToken: string, data: CreateOrderData): Observable<Order> {
    return this.http.post<Order>(`${this.baseUrl}/orders`, data, { headers: this.cartHeaders(cartToken) });
  }

  // Vereist login — de auth interceptor voegt automatisch de Bearer-token toe, de backend
  // haalt de eigen bestellingen op via het Auth0-ID in dat token.
  getMyOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}/orders/my`);
  }

  getOrder(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/orders/${id}`);
  }

  // ── Bestellingen (admin) ─────────────────────────────────────────────
  getAllOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}/orders`);
  }

  updateOrderStatus(id: number, status: OrderStatus): Observable<Order> {
    return this.http.put<Order>(`${this.baseUrl}/orders/${id}/status`, { status });
  }

  deleteOrder(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/orders/${id}`);
  }

  // ── Profiel (ingelogde klant) ───────────────────────────────────────
  // Voor het vooraf invullen van het checkout-formulier bij een terugkerende klant
  getProfile(): Observable<CustomerProfile | null> {
    return this.http.get<CustomerProfile | null>(`${this.baseUrl}/profile/me`);
  }

  updateProfile(data: CustomerProfile): Observable<CustomerProfile> {
    return this.http.put<CustomerProfile>(`${this.baseUrl}/profile/me`, data);
  }

  // ── Contact ─────────────────────────────────────────────────────────
  sendContact(data: { naam: string; email: string; telefoon?: string; bericht: string }): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/contact`, data);
  }
}
