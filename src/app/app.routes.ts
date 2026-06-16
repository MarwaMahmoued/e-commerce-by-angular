import { Routes } from '@angular/router';
import { LogInComponent } from '../components/log-in/log-in';
import { SignUp } from '../components/sign-up/sign-up';
import { ErrorComponent } from '../components/error/error';
import { authGuard } from '../guards/auth-guard';
import { adminGuard } from '../guards/admin.guard';
import { MainLayout } from '../components/main-layout/main-layout';
import { HomeComponent } from '../components/home/home';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'home', component: HomeComponent },
      { 
        path: 'orders', 
        canActivate: [authGuard],
        loadComponent: () => import('../components/orders/orders').then(m => m.OrdersComponent) 
      },
      { 
        path: 'favorites', 
        canActivate: [authGuard],
        loadComponent: () => import('../components/favorites/favorites').then(m => m.FavoritesComponent) 
      },
      { 
        path: 'admin', 
        canActivate: [adminGuard],
        loadComponent: () => import('../components/admin-dashboard/admin-dashboard').then(m => m.AdminDashboardComponent) 
      },
      { 
        path: 'checkout', 
        canActivate: [authGuard],
        loadComponent: () => import('../components/checkout/checkout').then(m => m.CheckoutComponent) 
      },
      { 
        path: 'order-success', 
        canActivate: [authGuard],
        loadComponent: () => import('../components/success/success').then(m => m.SuccessComponent) 
      },
    ]
  },
  {
    path: 'products',
    canActivateChild: [authGuard],
    loadChildren: () =>
      import('../components/products/products.routes')
        .then((m) => m.productsRoutes)
  },
  { path: 'signup', component: SignUp },
  { path: 'login', component: LogInComponent },
  { path: '**', component: ErrorComponent }
];