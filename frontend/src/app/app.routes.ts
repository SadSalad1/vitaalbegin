import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { adminGuard } from './auth/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent),
  },
  {
    path: 'diensten',
    loadComponent: () => import('./pages/diensten/diensten').then(m => m.DienstenComponent),
  },
  {
    path: 'vroedvrouw',
    loadComponent: () => import('./pages/vroedvrouw/vroedvrouw').then(m => m.VroedvrouwComponent),
  },
  {
    path: 'acupunctuur',
    loadComponent: () => import('./pages/acupunctuur/acupunctuur').then(m => m.AcupunctuurComponent),
  },
  {
    path: 'webshop',
    loadComponent: () => import('./pages/webshop/webshop').then(m => m.WebshopComponent),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then(m => m.ContactComponent),
  },
  {
    path: 'winkelmand',
    loadComponent: () => import('./pages/winkelmand/winkelmand').then(m => m.WinkelmandComponent),
  },
  {
    path: 'checkout',
    loadComponent: () => import('./pages/checkout/checkout').then(m => m.CheckoutComponent),
    canActivate: [authGuard],
  },
  {
    path: 'mijn-bestellingen',
    loadComponent: () => import('./pages/mijn-bestellingen/bestellingen').then(m => m.BestellingenComponent),
    canActivate: [authGuard],
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    children: [
      {
        path: 'producten',
        loadComponent: () => import('./pages/admin/producten/admin-producten').then(m => m.AdminProductenComponent),
      },
      {
        path: 'bestellingen',
        loadComponent: () => import('./pages/admin/bestellingen/admin-bestellingen').then(m => m.AdminBestellingenComponent),
      },
      {
        path: 'gebruikers',
        loadComponent: () => import('./pages/admin/gebruikers/admin-gebruikers').then(m => m.AdminGebruikersComponent),
      },
      {
        path: 'contact',
        loadComponent: () => import('./pages/admin/contact/admin-contact').then(m => m.AdminContactComponent),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
