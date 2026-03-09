import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoading()) {
    // Wait for auth to load
    return new Promise<boolean>((resolve) => {
      const check = () => {
        if (!authService.isLoading()) {
          if (authService.user()) {
            resolve(true);
          } else {
            router.navigate(['/sign-in']);
            resolve(false);
          }
        } else {
          setTimeout(check, 50);
        }
      };
      check();
    });
  }

  if (authService.user()) {
    return true;
  }

  router.navigate(['/sign-in']);
  return false;
};
