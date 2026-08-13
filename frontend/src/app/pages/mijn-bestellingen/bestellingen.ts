import { Component } from '@angular/core';

@Component({
  selector: 'app-bestellingen',
  standalone: true,
  template: `
    <div class="page-header">
      <div class="container">
        <h1>Mijn bestellingen</h1>
        <p>Een overzicht van al jouw aankopen in de webshop.</p>
      </div>
    </div>
    <section class="section">
      <div class="container" style="text-align:center; color: var(--text-muted)">
        <p>Je hebt nog geen bestellingen geplaatst.</p>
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
export class BestellingenComponent {}
