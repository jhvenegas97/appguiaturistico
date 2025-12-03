import { Routes } from '@angular/router';

import { AuthPage } from './auth.page';

export const routes: Routes = [
  {
    path: '',
    component: AuthPage,
  },
  {
    path: 'login',
    component: AuthPage,
  },
  {
    path: 'signup',
    component: AuthPage,
  },
  {
    path: 'reset',
    component: AuthPage,
  },
  { path: '**', redirectTo: 'login', pathMatch: 'full' },
];
