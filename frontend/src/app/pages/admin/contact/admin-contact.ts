import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../../services/contact.service';
import { ContactMessage } from '../../../models/contact-message.model';
import { SortState, initialSortState, toggleSort, sortIcon, applySort, matchesSearch } from '../../../shared/table-sort.util';

type ContactColumn = 'naam' | 'email' | 'datum' | 'status';

@Component({
  selector: 'app-admin-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-contact.html',
  styleUrl: './admin-contact.css',
})
export class AdminContactComponent implements OnInit {
  messages: ContactMessage[] = [];
  loading = true;
  error = false;

  expandedId: number | null = null;
  deleteConfirmId: number | null = null;

  // Zoeken, filteren en sorteren van de tabel
  searchTerm = '';
  filterStatus: '' | 'gelezen' | 'nieuw' = '';
  sort: SortState<ContactColumn> = initialSortState<ContactColumn>();

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = false;
    this.contactService.getAllMessages().subscribe({
      next: (data) => {
        this.messages = data;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      },
    });
  }

  get unreadCount(): number {
    return this.messages.filter((m) => !m.gelezen).length;
  }

  toggleExpand(message: ContactMessage): void {
    this.expandedId = this.expandedId === message.id ? null : message.id;
    // Automatisch als gelezen markeren zodra Inge een bericht openklapt
    if (this.expandedId === message.id && !message.gelezen) {
      this.contactService.markAsRead(message.id).subscribe({
        next: (updated) => (message.gelezen = updated.gelezen),
      });
    }
  }

  confirmDelete(id: number): void {
    this.deleteConfirmId = id;
  }

  cancelDelete(): void {
    this.deleteConfirmId = null;
  }

  doDelete(id: number): void {
    this.contactService.deleteMessage(id).subscribe({
      next: () => {
        this.messages = this.messages.filter((m) => m.id !== id);
        this.deleteConfirmId = null;
        if (this.expandedId === id) this.expandedId = null;
      },
    });
  }

  // ---- Zoeken, filteren, sorteren ----

  /** Berichten na het toepassen van zoekterm, statusfilter én sortering. */
  get filteredMessages(): ContactMessage[] {
    const filtered = this.messages.filter((m) =>
      matchesSearch(this.searchTerm, m.naam, m.email, m.telefoon, m.bericht) &&
      (!this.filterStatus || (this.filterStatus === 'gelezen' ? m.gelezen : !m.gelezen))
    );

    return applySort(filtered, this.sort, (message, column): unknown => {
      switch (column) {
        case 'naam':   return message.naam;
        case 'email':  return message.email;
        case 'datum':  return new Date(message.createdAt);
        case 'status': return message.gelezen;
      }
    });
  }

  setSort(column: ContactColumn): void {
    this.sort = toggleSort(this.sort, column);
  }

  sortIconFor(column: ContactColumn): string {
    return sortIcon(this.sort, column);
  }

  get hasActiveFilters(): boolean {
    return !!this.searchTerm || !!this.filterStatus;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.filterStatus = '';
  }
}
