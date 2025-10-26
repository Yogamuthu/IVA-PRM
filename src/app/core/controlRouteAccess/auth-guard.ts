import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state): boolean | UrlTree  => {
 const router = inject(Router);

  const isLoggedIn = !!localStorage.getItem('isLoggedIn'); 
  if (!isLoggedIn) {
    router.navigate(['/login']); 
    return false;
  }

  return true; 
};

