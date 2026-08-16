import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { Subscription } from 'rxjs';
import { OrderService } from '../../services/order.service';
import { ProfileService } from '../../services/profile.service';
import { Order } from '../../models/order.model';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../auth/auth.service';

interface CheckoutModel {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  street: string;
  postalCode: string;
  city: string;
}

// Checkout-pagina: enkel bereikbaar voor ingelogde klanten (zie authGuard op de route in
// app.routes.ts). Vult het formulier waar mogelijk vooraf in met Auth0-profielgegevens
// (naam/e-mail) en de laatst gebruikte adresgegevens (via ProfileService/backend), en plaatst
// bij het versturen effectief een bestelling op basis van de huidige winkelmand.
@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class CheckoutComponent implements OnInit, OnDestroy {
  model: CheckoutModel = {
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    street: '',
    postalCode: '',
    city: '',
  };

  cartLoaded = false;
  cartEmpty = false;
  itemCount = 0;
  subtotal = 0;

  submitting = false;
  success = false;
  errorMessage: string | null = null;
  placedOrder: Order | null = null;

  private subscriptions = new Subscription();

  constructor(
    private orderService: OrderService,
    private profileService: ProfileService,
    public cart: CartService,
    public auth: AuthService,
  ) {}

  ngOnInit(): void {
    this.subscriptions.add(
      this.cart.cart$.subscribe((currentCart) => {
        if (!currentCart) return;
        this.cartLoaded = true;
        this.itemCount = currentCart.items?.reduce((sum, i) => sum + i.quantity, 0) ?? 0;
        this.cartEmpty = this.itemCount === 0;
        this.subtotal = (currentCart.items ?? []).reduce(
          (sum, item) => sum + Number(item.product.price) * item.quantity,
          0,
        );
      }),
    );

    // Auth0-profiel: naam en e-mailadres vooraf invullen
    this.subscriptions.add(
      this.auth.user$.subscribe((user) => {
        if (user) {
          this.model.customerName = this.model.customerName || user.name || '';
          this.model.customerEmail = this.model.customerEmail || user.email || '';
        }
      }),
    );

    // Eigen profiel (adres van een vorige bestelling), enkel relevant voor ingelogde klant —
    // deze pagina is sowieso al enkel bereikbaar na login.
    this.profileService.getProfile().subscribe({
      next: (profile) => {
        if (!profile) return;
        this.model.customerPhone = this.model.customerPhone || profile.phone || '';
        this.model.street = this.model.street || profile.street || '';
        this.model.postalCode = this.model.postalCode || profile.postalCode || '';
        this.model.city = this.model.city || profile.city || '';
      },
      error: () => {
        // Nog geen profiel beschikbaar (eerste bestelling) — gewoon een leeg formulier tonen.
      },
    });
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  onSubmit(form: NgForm): void {
    if (form.invalid || this.cartEmpty || this.submitting) return;

    this.submitting = true;
    this.errorMessage = null;

    this.orderService.createOrder(this.cart.token, this.model).subscribe({
      next: (order) => {
        this.submitting = false;
        this.success = true;
        this.placedOrder = order;
        this.cart.clearLocal();
      },
      error: (err) => {
        this.submitting = false;
        if (err?.status === 400 && err?.error?.message === 'Winkelmand is leeg.') {
          this.cartEmpty = true;
        }
        this.errorMessage = 'Er ging iets mis bij het plaatsen van je bestelling. Probeer het opnieuw.';
      },
    });
  }
}
