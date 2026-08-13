import { Component, OnInit } from '@angular/core';
import { ApiService, Appointment } from '../../../services/api.service';

@Component({
  selector: 'app-admin-afspraken',
  standalone: true,
  templateUrl: './admin-afspraken.html',
  styleUrl: './admin-afspraken.css',
})
export class AdminAfsprakenComponent implements OnInit {
  appointments: Appointment[] = [];
  loading = true;
  error = false;
  deleteConfirmId: number | null = null;
  updatingId: number | null = null;

  statusLabels: Record<string, string> = {
    pending:   'In behandeling',
    confirmed: 'Bevestigd',
    cancelled: 'Geannuleerd',
  };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.api.getAllAppointments().subscribe({
      next: data => { this.appointments = data; this.loading = false; },
      error: ()   => { this.error = true;       this.loading = false; },
    });
  }

  setStatus(appointment: Appointment, status: 'pending' | 'confirmed' | 'cancelled'): void {
    if (appointment.status === status) return;
    this.updatingId = appointment.id;
    this.api.updateAppointment(appointment.id, { status }).subscribe({
      next: updated => {
        appointment.status = updated.status;
        this.updatingId = null;
      },
      error: () => { this.updatingId = null; },
    });
  }

  confirmDelete(id: number): void { this.deleteConfirmId = id; }
  cancelDelete(): void            { this.deleteConfirmId = null; }

  doDelete(id: number): void {
    this.api.deleteAppointment(id).subscribe({
      next: () => {
        this.appointments = this.appointments.filter(a => a.id !== id);
        this.deleteConfirmId = null;
      },
    });
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleString('nl-BE', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  }
}
