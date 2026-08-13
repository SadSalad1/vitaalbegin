import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { ApiService, Service } from '../../../services/api.service';

@Component({
  selector: 'app-admin-diensten',
  standalone: true,
  imports: [ReactiveFormsModule, DecimalPipe],
  templateUrl: './admin-diensten.html',
  styleUrl: './admin-diensten.css',
})
export class AdminDienstenComponent implements OnInit {
  services: Service[] = [];
  loading = true;
  error = false;

  showForm = false;
  editingId: number | null = null;
  saving = false;
  saveError = false;
  deleteConfirmId: number | null = null;

  form: FormGroup;

  constructor(private api: ApiService, private fb: FormBuilder) {
    this.form = this.fb.group({
      name:        ['', [Validators.required, Validators.minLength(2)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price:       [null, [Validators.required, Validators.min(0)]],
      duration:    [null, [Validators.required, Validators.min(5)]],
      isActive:    [true],
    });
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.api.getServicesAdmin().subscribe({
      next: data => { this.services = data; this.loading = false; },
      error: ()   => { this.error = true;   this.loading = false; },
    });
  }

  openCreate(): void {
    this.editingId = null;
    this.form.reset({ isActive: true });
    this.showForm = true;
    this.saveError = false;
  }

  openEdit(service: Service): void {
    this.editingId = service.id;
    this.form.patchValue(service);
    this.showForm = true;
    this.saveError = false;
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.saveError = false;

    const request$ = this.editingId
      ? this.api.updateService(this.editingId, this.form.value)
      : this.api.createService(this.form.value);

    request$.subscribe({
      next: () => { this.saving = false; this.closeForm(); this.load(); },
      error: () => { this.saving = false; this.saveError = true; },
    });
  }

  confirmDelete(id: number): void { this.deleteConfirmId = id; }
  cancelDelete(): void            { this.deleteConfirmId = null; }

  doDelete(id: number): void {
    this.api.deleteService(id).subscribe({
      next: () => {
        this.services = this.services.filter(s => s.id !== id);
        this.deleteConfirmId = null;
        if (this.editingId === id) this.closeForm();
      },
    });
  }

  get f() { return this.form.controls; }
}
