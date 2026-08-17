import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-gebruikers',
  standalone: true,
  template: `
    <div class="admin-page-header">
      <div class="container">
        <h1>Gebruikersbeheer</h1>
        <p>Beheer de gebruikersaccounts via Auth0.</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="bg-background-alt rounded-xl p-8 max-w-[540px] mx-auto text-center">
          <h2 class="font-display text-primary mb-4">Auth0 Management</h2>
          <p class="text-text-muted mb-6 leading-[1.7]">
            Gebruikersbeheer gebeurt via de Auth0 Management API.
            Configureer de Auth0 Management API credentials in de backend om gebruikers
            hier te kunnen beheren.
          </p>
          <a
            href="https://manage.auth0.com"
            target="_blank"
            rel="noopener"
            class="btn btn--primary"
          >
            Naar Auth0 Dashboard
          </a>
        </div>
      </div>
    </section>
  `,
})
export class AdminGebruikersComponent {}
