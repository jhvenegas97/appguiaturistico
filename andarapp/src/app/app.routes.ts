import { AuthGuard, redirectUnauthorizedTo } from '@angular/fire/auth-guard';
import { Routes } from '@angular/router';

const redirectUnauthorizedToLogin = () => redirectUnauthorizedTo('/auth/login');

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'upsert-customer-profile',
    pathMatch: 'full',
  },
  {
    path: 'upsert-customer-profile',
    loadComponent: () => import('./features/customer/pages/upsert-customer-profile/upsert-customer-profile.page').then((m) => m.UpsertCustomerProfilePage),
    canActivate: [AuthGuard],
    data: { authGuardPipe: redirectUnauthorizedToLogin },
  },
  {
    path: 'customer-profile',
    loadComponent: () => import('./features/customer/pages/customer-profile/customer-profile.page').then(m => m.CustomerProfilePage),
    canActivate: [AuthGuard],
    data: { authGuardPipe: redirectUnauthorizedToLogin },
  },
  {
    path: 'customer-profile-detail/:id',
    loadComponent: () => import('./features/customer/pages/customer-profile-detail/customer-profile-detail.page').then(m => m.CustomerProfileDetailPage),
    canActivate: [AuthGuard],
    data: { authGuardPipe: redirectUnauthorizedToLogin },
  },
  {
    path: 'upsert-path',
    loadComponent: () => import('./features/paths/pages/upsert-path/upsert-path.page').then(m => m.UpsertPathPage),
    canActivate: [AuthGuard],
    data: { authGuardPipe: redirectUnauthorizedToLogin },
  },
  {
    path: 'path-detail/:id',
    loadComponent: () => import('./features/paths/pages/path-detail/path-detail.page').then(m => m.PathDetailPage),
    canActivate: [AuthGuard],
    data: { authGuardPipe: redirectUnauthorizedToLogin },
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/authentication/auth/auth.routes').then((m) => m.routes),
  }
];
