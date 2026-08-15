import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { ApiService, Product } from '../../../services/api.service';

const CATEGORIES = [
  { value: 'mama-verzorging',            label: 'Mama verzorging' },
  { value: 'borstvoeding-hulpmiddelen',  label: 'Borstvoeding hulpmiddelen' },
  { value: 'borstvoeding-kolven',        label: 'Borstvoeding kolven' },
  { value: 'voeding-flesjes',            label: 'Voeding & flesjes' },
];

@Component({
  selector: 'app-admin-producten',
  standalone: true,
  imports: [ReactiveFormsModule, DecimalPipe],
  templateUrl: './admin-producten.html',
  styleUrl: './admin-producten.css',
})
export class AdminProductenComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  error = false;
  categories = CATEGORIES;

  showForm = false;
  editingId: number | null = null;
  saving = false;
  saveError = false;
  deleteConfirmId: number | null = null;

  imagePreviewUrl: string | null = null;
  uploadingImage = false;
  uploadError = false;

  form: FormGroup;

  constructor(private api: ApiService, private fb: FormBuilder) {
    this.form = this.fb.group({
      name:        ['', [Validators.required, Validators.minLength(2)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price:       [null, [Validators.required, Validators.min(0)]],
      stock:       [null, [Validators.required, Validators.min(0)]],
      imageUrl:    ['', Validators.required],
      category:    ['', Validators.required],
      isActive:    [true],
    });
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.api.getProductsAdmin().subscribe({
      next: data => { this.products = data; this.loading = false; },
      error: ()   => { this.error = true;   this.loading = false; },
    });
  }

  openCreate(): void {
    this.editingId = null;
    this.form.reset({ isActive: true });
    this.imagePreviewUrl = null;
    this.uploadError = false;
    this.showForm = true;
    this.saveError = false;
  }

  openEdit(product: Product): void {
    this.editingId = product.id;
    this.form.patchValue(product);
    this.imagePreviewUrl = product.imageUrl || null;
    this.uploadError = false;
    this.showForm = true;
    this.saveError = false;
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
  }

  // Wordt aangeroepen zodra de admin een bestand kiest in de bestandskiezer.
  // Uploadt meteen naar de backend en zet de teruggekregen URL in het (verborgen) imageUrl-veld.
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      this.uploadError = true;
      input.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.uploadError = true;
      input.value = '';
      return;
    }

    this.uploadError = false;
    this.uploadingImage = true;
    this.imagePreviewUrl = URL.createObjectURL(file);

    this.api.uploadProductImage(file).subscribe({
      next: ({ url }) => {
        this.form.patchValue({ imageUrl: url });
        this.form.get('imageUrl')?.markAsTouched();
        this.uploadingImage = false;
      },
      error: () => {
        this.uploadingImage = false;
        this.uploadError = true;
      },
    });

    input.value = '';
  }

  save(): void {
    if (this.form.invalid || this.uploadingImage) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.saveError = false;

    const request$ = this.editingId
      ? this.api.updateProduct(this.editingId, this.form.value)
      : this.api.createProduct(this.form.value);

    request$.subscribe({
      next: () => { this.saving = false; this.closeForm(); this.load(); },
      error: () => { this.saving = false; this.saveError = true; },
    });
  }

  confirmDelete(id: number): void { this.deleteConfirmId = id; }
  cancelDelete(): void            { this.deleteConfirmId = null; }

  doDelete(id: number): void {
    this.api.deleteProduct(id).subscribe({
      next: () => {
        this.products = this.products.filter(p => p.id !== id);
        this.deleteConfirmId = null;
        if (this.editingId === id) this.closeForm();
      },
    });
  }

  categoryLabel(value: string): string {
    return CATEGORIES.find(c => c.value === value)?.label ?? value;
  }

  get f() { return this.form.controls; }
}
