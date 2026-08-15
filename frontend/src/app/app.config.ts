import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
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
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAuth0({
      domain: 'dev-ztzr887furgmabue.eu.auth0.com',
      clientId: '1DD8g8GIUQcs4eqnVr2I9r4WjMqSvjJE',
      authorizationParams: {
        redirect_uri: window.location.origin,
        audience: 'http://localhost:3000/',
      },
    }),
  ],
};
