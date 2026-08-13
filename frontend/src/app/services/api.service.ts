import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  duration: number;
  isActive: boolean;
}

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

export interface Appointment {
  id: number;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  appointmentDate: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes: string;
  location: string;
  createdAt: string;
  service: Service;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  // ── Services (publiek) ──────────────────────────────────────────────
  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.baseUrl}/services`);
  }

  // ── Services (admin) ────────────────────────────────────────────────
  getServicesAdmin(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.baseUrl}/services/admin`);
  }

  createService(data: Partial<Service>): Observable<Service> {
    return this.http.post<Service>(`${this.baseUrl}/services`, data);
  }

  updateService(id: number, data: Partial<Service>): Observable<Service> {
    return this.http.put<Service>(`${this.baseUrl}/services/${id}`, data);
  }

  deleteService(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/services/${id}`);
  }

  // ── Products (publiek) ──────────────────────────────────────────────
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products`);
  }

  // ── Products (admin) ────────────────────────────────────────────────
  getProductsAdmin(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products/admin`);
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

  // ── Appointments (admin) ────────────────────────────────────────────
  getAllAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.baseUrl}/appointments`);
  }

  updateAppointment(id: number, data: Partial<Appointment>): Observable<Appointment> {
    return this.http.put<Appointment>(`${this.baseUrl}/appointments/${id}`, data);
  }

  deleteAppointment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/appointments/${id}`);
  }

  // ── Contact ─────────────────────────────────────────────────────────
  sendContact(data: { naam: string; email: string; telefoon?: string; bericht: string }): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/contact`, data);
  }
}
