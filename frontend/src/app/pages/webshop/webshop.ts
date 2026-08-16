import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';
import { SortState, applySort, matchesSearch } from '../../shared/table-sort.util';

type SortOption = 'default' | 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc';

// Voor elke sorteeroptie in de dropdown de bijhorende SortState (hergebruikt dezelfde
// sorteer-utility als de admin-tabellen, i.p.v. hier een eigen vergelijkingslogica te schrijven).
const SORT_STATES: Record<SortOption, SortState<'name' | 'price'>> = {
  'default':     { column: null,  direction: null },
  'name-asc':    { column: 'name',  direction: 'asc' },
  'name-desc':   { column: 'name',  direction: 'desc' },
  'price-asc':   { column: 'price', direction: 'asc' },
  'price-desc':  { column: 'price', direction: 'desc' },
};

@Component({
  selector: 'app-webshop',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './webshop.html',
  styleUrl: './webshop.css',
})
export class WebshopComponent implements OnInit {
  products: Product[] = [];
  // Categorieën komen uit de backend (beheerd door de admin) i.p.v. enkel afgeleid uit de
  // geladen producten — zo verschijnt een nieuw aangemaakte categorie meteen als filteroptie,
  // ook al heeft ze nog geen enkel product.
  categories: Category[] = [];
  selectedCategory = 'all';
  loading = true;
  error = false;

  // Zoeken, filteren en sorteren
  searchTerm = '';
  onlyInStock = false;
  sortOption: SortOption = 'default';

  // Id van het product dat op dit moment aan de mand wordt toegevoegd (voor de knop-status)
  addingProductId: number | null = null;
  // Id van het product dat net succesvol toegevoegd werd (voor de tijdelijke "Toegevoegd!"-tekst)
  addedProductId: number | null = null;
  cartError: string | null = null;

  // Productdetail-popup: toont het volledige, niet-afgekapte product (naam, categorie,
  // volledige beschrijving, ...) en laat vanuit daar ook toevoegen aan de winkelmand toe.
  selectedProduct: Product | null = null;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private cart: CartService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    // Als er via de URL een productid meegegeven is (bv. vanuit de carrousel op de homepagina),
    // opent de detailpopup van dat product automatisch zodra de producten geladen zijn.
    const requestedProductId = Number(this.route.snapshot.queryParamMap.get('product'));

    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;

        if (requestedProductId) {
          const product = data.find(p => p.id === requestedProductId);
          if (product) this.openProductDetail(product);
        }
      },
      error: () => {
        this.error = true;
        this.loading = false;
      },
    });

    this.categoryService.getCategories().subscribe({
      next: (data) => { this.categories = data; },
    });
  }

  /** Producten na het toepassen van categorie, zoekterm, voorraadfilter én sortering. */
  get filteredProducts(): Product[] {
    const filtered = this.products.filter(p =>
      (this.selectedCategory === 'all' || p.category === this.selectedCategory) &&
      (!this.onlyInStock || p.stock > 0) &&
      matchesSearch(this.searchTerm, p.name, p.description, p.category)
    );

    return applySort(filtered, SORT_STATES[this.sortOption], (product, column) =>
      column === 'name' ? product.name : product.price
    );
  }

  get hasActiveFilters(): boolean {
    return !!this.searchTerm || this.onlyInStock || this.sortOption !== 'default' || this.selectedCategory !== 'all';
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.onlyInStock = false;
    this.sortOption = 'default';
    this.selectedCategory = 'all';
  }

  openProductDetail(product: Product): void {
    this.selectedProduct = product;
    document.body.style.overflow = 'hidden'; // achtergrond niet laten meescrollen terwijl de popup open staat
  }

  closeProductDetail(): void {
    this.selectedProduct = null;
    document.body.style.overflow = '';
  }

  // Sluit de popup ook met de Escape-toets
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedProduct) this.closeProductDetail();
  }

  addToCart(product: Product): void {
    if (product.stock === 0 || this.addingProductId) return;

    this.cartError = null;
    this.addingProductId = product.id;
    this.cart.addItem(product.id, 1).subscribe({
      next: () => {
        this.addingProductId = null;
        this.addedProductId = product.id;
        setTimeout(() => {
          if (this.addedProductId === product.id) {
            this.addedProductId = null;
          }
        }, 1800);
      },
      error: () => {
        this.addingProductId = null;
        this.cartError = 'Toevoegen aan de winkelmand is niet gelukt. Probeer het opnieuw.';
      },
    });
  }
}
