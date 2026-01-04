import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { UserRole } from '../models/user.model';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }

  const currentUser = authService.currentUser();

  // First time login check
  if (currentUser?.isFirstLogin) {
    // Allow access to student dashboard to handle the form
    if (state.url === '/student') {
      return true;
    }
    // Redirect to student dashboard for any other route
    return router.createUrlTree(['/student']);
  }

  // If not first login, but trying to access personal-info, redirect to dashboard
  if (state.url === '/personal-info') {
    const userRole = currentUser?.role;
    if (userRole === 'admin') return router.createUrlTree(['/admin']);
    if (userRole === 'academician') return router.createUrlTree(['/academician']);
    if (userRole === 'student') return router.createUrlTree(['/student']);
    return router.createUrlTree(['/']);
  }

  const requiredRole = route.data?.['role'] as UserRole;
  if (requiredRole && !authService.hasRole(requiredRole)) {
    const userRole = currentUser?.role;
    if (userRole === 'admin') return router.createUrlTree(['/admin']);
    if (userRole === 'academician') return router.createUrlTree(['/academician']);
    if (userRole === 'student') return router.createUrlTree(['/student']);
    return router.createUrlTree(['/login']);
  }

  return true;
};
