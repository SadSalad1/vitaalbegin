import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { filter, switchMap, take, tap } from 'rxjs';

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.isLoading$.pipe(
    filter(loading => !loading),
    take(1),
    switchMap(() => auth.isAdmin$),
    take(1),
    tap(isAdmin => {
      if (!isAdmin) {
        router.navigate(['/']);
      }
    }),
  );
};
