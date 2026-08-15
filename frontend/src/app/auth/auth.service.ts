import { Injectable } from '@angular/core';
import { AuthService as Auth0Service } from '@auth0/auth0-angular';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLoading$: Observable<boolean>;
  isLoggedIn$: Observable<boolean>;
  user$: Observable<any>;
  roles$: Observable<string[]>;
  isAdmin$: Observable<boolean>;

  constructor(private auth0: Auth0Service) {
    this.isLoading$  = this.auth0.isLoading$;
    this.isLoggedIn$ = this.auth0.isAuthenticated$;
    this.user$       = this.auth0.user$;
    this.roles$ = this.auth0.user$.pipe(
      map(user => user?.['https://vitaalbegin-api/roles'] || []),
    );
    this.isAdmin$ = this.roles$.pipe(
      map(roles => roles.includes('admin')),
    );
  }

  login(): void {
    this.auth0.loginWithRedirect();
  }

  signup(): void {
    this.auth0.loginWithRedirect({
      authorizationParams: { screen_hint: 'signup' },
    });
  }

  logout(): void {
    this.auth0.logout({
      logoutParams: { returnTo: window.location.origin },
    });
  }
}
