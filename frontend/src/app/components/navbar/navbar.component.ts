import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { AuthService } from '../../auth/auth.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './navbar.component.html',
  // Alle styling gebeurt via Tailwind-utility-classes in het template; enkel de :host-regel
  // (display: block voor het custom element zelf) kan niet als HTML-class uitgedrukt worden,
  // vandaar hier als host-metadata i.p.v. in een apart CSS-bestand.
  host: { class: 'block' },
})
export class NavbarComponent {
  menuOpen = false;
  adminMenuOpen = false;
  scrolled = false;

  constructor(public auth: AuthService, public cart: CartService) {}

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
    this.adminMenuOpen = false;
  }

  closeMenu(): void {
    this.menuOpen = false;
    this.adminMenuOpen = false;
  }

  toggleAdminMenu(event: Event): void {
    event.stopPropagation();
    this.adminMenuOpen = !this.adminMenuOpen;
  }

  /**
   * De navbar zelf wordt niet herbouwd bij het navigeren (enkel de pagina in
   * de <router-outlet>), dus een aangeklikte link in de "Diensten"-dropdown
   * behoudt focus na de navigatie. Omdat het menu open blijft zolang de link
   * (of het menu) focus of hover heeft, bleef de dropdown daardoor over de
   * nieuwe pagina hangen. Direct blur()'en na de klik lost dat op.
   */
  blurLink(event: Event): void {
    (event.currentTarget as HTMLElement).blur();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 40;
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.adminMenuOpen = false;
  }
}
