import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order, OrderStatus } from '../../models/order.model';

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'In behandeling',
  paid: 'Betaald',
  shipped: 'Verzonden',
  completed: 'Afgehandeld',
  cancelled: 'Geannuleerd',
};

@Component({
  selector: 'app-bestellingen',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './bestellingen.html',
  styleUrl: './bestellingen.css',
})
export class BestellingenComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  error = false;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.orderService.getMyOrders().subscribe({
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

  statusLabel(status: OrderStatus): string {
    return STATUS_LABELS[status] ?? status;
  }
}
