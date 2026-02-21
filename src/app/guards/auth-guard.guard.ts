import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AccountService } from '../Services/account.service';
import { map, catchError, of } from 'rxjs';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const accountSer = inject(AccountService);
  const router = inject(Router);

  return accountSer.getAuthState().pipe(
    map(auth => {
      console.log(auth);
      if (auth?.isAuthenticated) {
        return true;
      }

      router.navigate(
        ['/account/login'],
        { queryParams: { returnUrl: state.url } }
      );
      return false;
    }),
    catchError(() => {
      router.navigate(
        ['/account/login'],
        { queryParams: { returnUrl: state.url } }
      );
      return of(false);
    })
  );
};
