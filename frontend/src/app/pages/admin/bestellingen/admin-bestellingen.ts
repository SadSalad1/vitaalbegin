import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../../../services/order.service';
import { Order, OrderStatus } from '../../../models/order.model';
import { SortState, initialSortState, toggleSort, sortIcon, applySort, matchesSearch } from '../../../shared/table-sort.util';

const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: 'pending',   label: 'In behandeling' },
  { value: 'paid',      label: 'Betaald' },
  { value: 'shipped',   label: 'Verzonden' },
  { value: 'completed', label: 'Afgehandeld' },
  { value: 'cancelled', label: 'Geannuleerd' },
];

type OrderColumn = 'id' | 'customer' | 'date' | 'items' | 'status' | 'total';

@Component({
  selector: 'app-admin-bestellingen',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-bestellingen.html',
  styleUrl: './admin-bestellingen.css',
})
export class AdminBestellingenComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  error = false;
  statusOptions = STATUS_OPTIONS;

  expandedId: number | null = null;
  statusUpdatingId: number | null = null;
  statusError: string | null = null;
  deleteConfirmId: number | null = null;

  // Zoeken, filteren en sorteren van de tabel
  searchTerm = '';
  filterStatus: OrderStatus | '' = '';
  sort: SortState<OrderColumn> = initialSortState<OrderColumn>();

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = false;
    this.orderService.getAllOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      },
    });
  }

  toggleExpand(id: number): void {
    this.expandedId = this.expandedId === id ? null : id;
  }

  statusLabel(status: OrderStatus): string {
    return STATUS_OPTIONS.find((s) => s.value === status)?.label ?? status;
  }

  onStatusChange(order: Order, newStatus: OrderStatus): void {
    if (newStatus === order.status) return;
    const previous = order.status;
    this.statusError = null;
    this.statusUpdatingId = order.id;
    order.status = newStatus; // optimistisch al aanpassen in de UI

    this.orderService.updateOrderStatus(order.id, newStatus).subscribe({
      next: (updated) => {
        order.status = updated.status;
        this.statusUpdatingId = null;
      },
      error: () => {
        order.status = previous; // terugzetten bij een mislukte aanroep
        this.statusUpdatingId = null;
        this.statusError = `Status van bestelling #${order.id} kon niet aangepast worden.`;
      },
    });
  }

  confirmDelete(id: number): void {
    this.deleteConfirmId = id;
  }

  cancelDelete(): void {
    this.deleteConfirmId = null;
  }

  doDelete(id: number): void {
    this.orderService.deleteOrder(id).subscribe({
      next: () => {
        this.orders = this.orders.filter((o) => o.id !== id);
        this.deleteConfirmId = null;
        if (this.expandedId === id) this.expandedId = null;
      },
    });
  }

  // ---- Zoeken, filteren, sorteren ----

  /** Bestellingen na het toepassen van zoekterm, statusfilter én sortering. */
  get filteredOrders(): Order[] {
    const filtered = this.orders.filter((o) =>
      matchesSearch(this.searchTerm, `#${o.id}`, o.customerName, o.customerEmail) &&
      (!this.filterStatus || o.status === this.filterStatus)
    );

    return applySort(filtered, this.sort, (order, column): unknown => {
      switch (column) {
        case 'id':       return order.id;
        case 'customer': return order.customerName;
        case 'date':     return new Date(order.createdAt);
        case 'items':    return order.items.length;
        case 'status':   return this.statusLabel(order.status);
        case 'total':    return order.totalPrice;
      }
    });
  }

  setSort(column: OrderColumn): void {
    this.sort = toggleSort(this.sort, column);
  }

  sortIconFor(column: OrderColumn): string {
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
