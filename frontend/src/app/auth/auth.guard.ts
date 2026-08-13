import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from './auth.service';
import { filter, switchMap, take, tap } from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);

  return auth.isLoading$.pipe(
    filter(loading => !loading),
    take(1),
    switchMap(() => auth.isLoggedIn$),
    take(1),
    tap(isLoggedIn => {
      if (!isLoggedIn) {
        auth.login();
      }
    }),
  );
};
