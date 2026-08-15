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
    path: 'webshop',
    loadComponent: () => import('./pages/webshop/webshop').then(m => m.WebshopComponent),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then(m => m.ContactComponent),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent),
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
        path: 'gebruikers',
        loadComponent: () => import('./pages/admin/gebruikers/admin-gebruikers').then(m => m.AdminGebruikersComponent),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
