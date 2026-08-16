import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAuth0 } from '@auth0/auth0-angular';
import { routes } from './app.routes';
import { authInterceptor } from './auth/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    // Zonder zone.js + deze provider merkt Angular niet dat een HTTP-call is afgerond:
    // de winkelmand/producten waren al geladen, maar de pagina bleef "hangen" tot een
    // willekeurige klik ergens anders (bv. de navbar) toevallig een change-detection-cyclus triggerde.
    provideZoneChangeDetection({ eventCoalescing: true }),
    // scrollPositionRestoration: 'top' zorgt ervoor dat elke nieuwe pagina bovenaan start
    // i.p.v. op de scrollpositie van de vorige pagina te blijven staan (Angular doet dit niet
    // automatisch). anchorScrolling laat #anker-links (bv. routerLink="/pagina#sectie") wel
    // naar dat specifieke element scrollen.
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' })),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAuth0({
      domain: 'dev-ztzr887furgmabue.eu.auth0.com',
      clientId: '1DD8g8GIUQcs4eqnVr2I9r4WjMqSvjJE',
      authorizationParams: {
        redirect_uri: window.location.origin,
        audience: 'http://localhost:3000/',
      },
      // Zonder dit ververst Auth0 de access token "stilzwijgend" via een verborgen iframe naar
      // *.auth0.com, wat een third-party cookie vereist om de Auth0-sessie te herkennen. Zodra
      // de browser third-party cookies blokkeert (standaard in Incognito, en steeds vaker ook
      // buiten Incognito) faalt die stille verversing, waardoor elke aanroep naar de backend
      // zonder Authorization-header vertrekt en de gebruiker onterecht een 401 krijgt — ook al
      // is die persoon wel degelijk ingelogd. Met refresh tokens gebeurt de verversing via een
      // eigen (first-party) refresh token in plaats van die iframe/cookie.
      useRefreshTokens: true,
      cacheLocation: 'localstorage',
    }),
  ],
};
