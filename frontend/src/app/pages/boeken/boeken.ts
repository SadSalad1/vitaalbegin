import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-boeken',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="page-header">
      <div class="container">
        <h1>Afspraak boeken</h1>
        <p>Kies een dienst en plan jouw afspraak bij Inge.</p>
      </div>
    </div>
    <section class="section">
      <div class="container" style="text-align:center; color: var(--text-muted)">
        <p>De boekingsmodule wordt binnenkort beschikbaar.</p>
        <a routerLink="/diensten" class="btn btn--outline" style="margin-top:1.5rem">Bekijk onze diensten</a>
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
  `],
})
export class BoekenComponent {}
