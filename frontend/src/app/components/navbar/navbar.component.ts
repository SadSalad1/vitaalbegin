import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  menuOpen = false;
  adminMenuOpen = false;
  scrolled = false;

  constructor(public auth: AuthService) {}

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

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 40;
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.adminMenuOpen = false;
  }
}
