import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-gebruikers',
  standalone: true,
  template: `
    <div class="page-header">
      <div class="container">
        <h1>Gebruikersbeheer</h1>
        <p>Beheer de gebruikersaccounts via Auth0.</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="info-card">
          <h2>Auth0 Management</h2>
          <p>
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
  styles: [`
    .page-header {
      background: var(--primary);
      padding: 4rem 0 3rem;
      text-align: center;
    }
    .page-header h1 {
      font-family: 'Playfair Display', serif;
      font-size: 3rem;
      color: #fff;
      margin-bottom: 0.75rem;
    }
    .page-header p { font-size: 1.1rem; color: rgba(255,255,255,0.75); }
    .info-card {
      background: var(--background-alt);
      border-radius: 12px;
      padding: 2rem;
      max-width: 540px;
      margin: 0 auto;
      text-align: center;
    }
    .info-card h2 {
      font-family: 'Playfair Display', serif;
      color: var(--primary);
      margin-bottom: 1rem;
    }
    .info-card p {
      color: var(--text-muted);
      margin-bottom: 1.5rem;
      line-height: 1.7;
    }
  `],
})
export class AdminGebruikersComponent {}
