import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api-config';
import { CustomerProfile } from '../models/customer-profile.model';

// Voor het vooraf invullen van het checkout-formulier bij een terugkerende, ingelogde klant.
@Injectable({ providedIn: 'root' })
export class ProfileService {
  private baseUrl = `${API_BASE_URL}/profile/me`;

  constructor(private http: HttpClient) {}

  getProfile(): Observable<CustomerProfile | null> {
    return this.http.get<CustomerProfile | null>(this.baseUrl);
  }
}
