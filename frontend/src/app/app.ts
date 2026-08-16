import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    <main>
      <router-outlet />
    </main>
    <app-footer />
  `,
  styles: [`
    main {
      /* De navbar is nu 'position: fixed' en neemt dus geen ruimte meer in de
         normale document-flow in — zonder deze margin zou de pagina-inhoud
         onder de header beginnen (en er dus 72px onder verstopt zitten). */
      margin-top: 72px;
      min-height: calc(100vh - 72px);
    }
  `],
})
export class AppComponent {}
