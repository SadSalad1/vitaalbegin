import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api-config';
import { ContactMessage } from '../models/contact-message.model';

export interface ContactFormData {
  naam: string;
  email: string;
  telefoon?: string;
  bericht: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private baseUrl = `${API_BASE_URL}/contact`;

  constructor(private http: HttpClient) {}

  sendContact(data: ContactFormData): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(this.baseUrl, data);
  }

  // ── Admin ────────────────────────────────────────────────────────────
  getAllMessages(): Observable<ContactMessage[]> {
    return this.http.get<ContactMessage[]>(this.baseUrl);
  }

  markAsRead(id: number): Observable<ContactMessage> {
    return this.http.put<ContactMessage>(`${this.baseUrl}/${id}/gelezen`, {});
  }

  deleteMessage(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
