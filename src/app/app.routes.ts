import { Routes } from '@angular/router';
import { Login } from './core/login/login';
import { authGuard } from './core/controlRouteAccess/auth-guard';


export const routes: Routes = [
  {
      path: 'login',
      component: Login
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./features/dashboard/dashboard-module').then(m => m.DashboardModule),
       canActivate: [authGuard]
  },
  {
    path: 'reports',
    loadChildren: () =>
      import('./features/reports/reports-module').then(m => m.ReportsModule),
     canActivate: [authGuard]
  },
  {
    path: 'management',
    loadChildren: () =>
      import('./features/management/management-module').then(m => m.ManagementModule),
      canActivate: [authGuard]
  },

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];
