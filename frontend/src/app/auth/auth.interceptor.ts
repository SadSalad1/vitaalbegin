import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { switchMap, from, catchError, timeout, take } from 'rxjs';
import { of } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  if (!req.url.includes('localhost:3000')) {
    return next(req);
  }

  return auth.isAuthenticated$.pipe(
    timeout(800),
    catchError(() => of(false)),
    take(1),
    switchMap(isAuthenticated => {
      if (!isAuthenticated) {
        return next(req);
      }

      return from(auth.getAccessTokenSilently()).pipe(
        switchMap(token => {
          const authReq = req.clone({
            setHeaders: { Authorization: `Bearer ${token}` },
          });
          return next(authReq);
        }),
        catchError(() => next(req)),
      );
    }),
  );
};
