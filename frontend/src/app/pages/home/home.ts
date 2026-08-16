import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

// Aantal producten dat tegelijk in de carrousel op de homepagina getoond wordt.
const VISIBLE_COUNT = 4;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  // Index van het eerste zichtbare product in de carrousel; schuift met 1 op per klik op een pijl.
  private startIndex = 0;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data) => (this.products = data),
      error: () => {},
    });
  }

  /** De producten die momenteel zichtbaar zijn (max. VISIBLE_COUNT), in een lus die rond het einde/begin wrapt. */
  get visibleProducts(): Product[] {
    const total = this.products.length;
    if (total === 0) return [];
    const count = Math.min(VISIBLE_COUNT, total);
    return Array.from({ length: count }, (_, i) => this.products[(this.startIndex + i) % total]);
  }

  // Pijlen enkel tonen/nuttig als er meer producten zijn dan er getoond worden.
  get showArrows(): boolean {
    return this.products.length > VISIBLE_COUNT;
  }

  prev(): void {
    const total = this.products.length;
    this.startIndex = (this.startIndex - 1 + total) % total;
  }

  next(): void {
    const total = this.products.length;
    this.startIndex = (this.startIndex + 1) % total;
  }
}
