import { Component, HostListener, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../models/product.model';
import { CategoryService } from '../../../services/category.service';
import { Category } from '../../../models/category.model';
import { SortState, initialSortState, toggleSort, sortIcon, applySort, matchesSearch } from '../../../shared/table-sort.util';

type ProductColumn = 'name' | 'category' | 'price' | 'stock' | 'status';

@Component({
  selector: 'app-admin-producten',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, DecimalPipe],
  templateUrl: './admin-producten.html',
  styleUrl: './admin-producten.css',
})
export class AdminProductenComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  error = false;

  // Categorieën komen nu uit de backend i.p.v. een hardcoded lijst, zodat een admin
  // er zelf bij kan maken (zie categorieën-popup hieronder).
  categories: Category[] = [];

  showForm = false;
  editingId: number | null = null;
  saving = false;
  saveError = false;
  deleteConfirmId: number | null = null;

  imagePreviewUrl: string | null = null;
  uploadingImage = false;
  uploadError = false;

  // Zoeken, filteren en sorteren van de tabel
  searchTerm = '';
  filterCategory = '';
  filterStatus: '' | 'active' | 'inactive' = '';
  sort: SortState<ProductColumn> = initialSortState<ProductColumn>();

  // Categorieën beheren (aparte popup, mee op deze pagina i.p.v. een eigen admin-pagina)
  showCategoryManager = false;
  categoryError: string | null = null;
  savingCategory = false;
  newCategoryName = '';
  editingCategoryId: number | null = null;
  editingCategoryName = '';
  deleteCategoryConfirmId: number | null = null;

  form: FormGroup;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private fb: FormBuilder,
  ) {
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
    this.loadCategories();
  }

  load(): void {
    this.loading = true;
    this.productService.getProductsAdmin().subscribe({
      next: data => { this.products = data; this.loading = false; },
      error: ()   => { this.error = true;   this.loading = false; },
    });
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: data => { this.categories = data; },
    });
  }

  openCreate(): void {
    this.editingId = null;
    this.form.reset({ isActive: true });
    this.imagePreviewUrl = null;
    this.uploadError = false;
    this.showForm = true;
    this.saveError = false;
    document.body.style.overflow = 'hidden'; // achtergrond niet laten meescrollen terwijl de popup open staat
  }

  openEdit(product: Product): void {
    this.editingId = product.id;
    this.form.patchValue(product);
    this.imagePreviewUrl = product.imageUrl || null;
    this.uploadError = false;
    this.showForm = true;
    this.saveError = false;
    document.body.style.overflow = 'hidden';
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
    document.body.style.overflow = '';
  }

  // Sluit de popup ook met de Escape-toets
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.showForm) this.closeForm();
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

    this.productService.uploadProductImage(file).subscribe({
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
      ? this.productService.updateProduct(this.editingId, this.form.value)
      : this.productService.createProduct(this.form.value);

    request$.subscribe({
      next: () => { this.saving = false; this.closeForm(); this.load(); },
      error: () => { this.saving = false; this.saveError = true; },
    });
  }

  confirmDelete(id: number): void { this.deleteConfirmId = id; }
  cancelDelete(): void            { this.deleteConfirmId = null; }

  doDelete(id: number): void {
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.products = this.products.filter(p => p.id !== id);
        this.deleteConfirmId = null;
        if (this.editingId === id) this.closeForm();
      },
    });
  }

  get f() { return this.form.controls; }

  // ---- Zoeken, filteren, sorteren ----

  /** Producten na het toepassen van zoekterm, kolomfilters én sortering. */
  get filteredProducts(): Product[] {
    const filtered = this.products.filter(p =>
      matchesSearch(this.searchTerm, p.name, p.category) &&
      (!this.filterCategory || p.category === this.filterCategory) &&
      (!this.filterStatus || (this.filterStatus === 'active' ? p.isActive : !p.isActive))
    );

    return applySort(filtered, this.sort, (product, column): unknown => {
      switch (column) {
        case 'name':     return product.name;
        case 'category': return product.category;
        case 'price':    return product.price;
        case 'stock':    return product.stock;
        case 'status':   return product.isActive;
      }
    });
  }

  setSort(column: ProductColumn): void {
    this.sort = toggleSort(this.sort, column);
  }

  sortIconFor(column: ProductColumn): string {
    return sortIcon(this.sort, column);
  }

  get hasActiveFilters(): boolean {
    return !!this.searchTerm || !!this.filterCategory || !!this.filterStatus;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.filterCategory = '';
    this.filterStatus = '';
  }

  // ---- Categorieën beheren ----

  openCategoryManager(): void {
    this.categoryError = null;
    this.newCategoryName = '';
    this.editingCategoryId = null;
    this.deleteCategoryConfirmId = null;
    this.showCategoryManager = true;
    document.body.style.overflow = 'hidden';
  }

  closeCategoryManager(): void {
    this.showCategoryManager = false;
    document.body.style.overflow = '';
  }

  // Sluit ook de categorieën-popup met Escape (naast het product-formulier hierboven)
  @HostListener('document:keydown.escape')
  onEscapeCategoryManager(): void {
    if (this.showCategoryManager) this.closeCategoryManager();
  }

  addCategory(): void {
    const name = this.newCategoryName.trim();
    if (!name || this.savingCategory) return;

    this.savingCategory = true;
    this.categoryError = null;
    this.categoryService.createCategory(name).subscribe({
      next: (category) => {
        this.categories = [...this.categories, category].sort((a, b) => a.name.localeCompare(b.name, 'nl'));
        this.newCategoryName = '';
        this.savingCategory = false;
      },
      error: (err) => {
        this.savingCategory = false;
        this.categoryError = err?.error?.message || 'Categorie kon niet toegevoegd worden.';
      },
    });
  }

  startCategoryRename(category: Category): void {
    this.editingCategoryId = category.id;
    this.editingCategoryName = category.name;
    this.categoryError = null;
  }

  cancelCategoryRename(): void {
    this.editingCategoryId = null;
    this.editingCategoryName = '';
  }

  saveCategoryRename(category: Category): void {
    const newName = this.editingCategoryName.trim();
    if (!newName || this.savingCategory) return;

    if (newName === category.name) {
      this.cancelCategoryRename();
      return;
    }

    const oldName = category.name;
    this.savingCategory = true;
    this.categoryError = null;
    this.categoryService.updateCategory(category.id, newName).subscribe({
      next: (updated) => {
        this.categories = this.categories
          .map(c => (c.id === updated.id ? updated : c))
          .sort((a, b) => a.name.localeCompare(b.name, 'nl'));
        // De producten die al geladen zijn in de tabel meteen mee bijwerken,
        // anders tonen ze nog even de oude categorienaam tot de pagina herladen wordt.
        this.products.forEach(p => { if (p.category === oldName) p.category = updated.name; });
        this.savingCategory = false;
        this.cancelCategoryRename();
      },
      error: (err) => {
        this.savingCategory = false;
        this.categoryError = err?.error?.message || 'Categorie kon niet hernoemd worden.';
      },
    });
  }

  confirmDeleteCategory(id: number): void {
    this.deleteCategoryConfirmId = id;
    this.categoryError = null;
  }

  cancelDeleteCategory(): void {
    this.deleteCategoryConfirmId = null;
  }

  doDeleteCategory(id: number): void {
    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        this.categories = this.categories.filter(c => c.id !== id);
        this.deleteCategoryConfirmId = null;
      },
      error: (err) => {
        this.deleteCategoryConfirmId = null;
        this.categoryError = err?.error?.message || 'Categorie kon niet verwijderd worden.';
      },
    });
  }
}
