import { Routes } from '@angular/router';
import { MainLayout } from '../main-layout/main-layout';
import { ProductList } from '../product-list/product-list';
import { SubmitProductComponent } from '../submit-product/submit-product';
import { ProductDetailsComponent } from '../product-details/product-details';
import { adminGuard } from '../../guards/admin.guard';

export const productsRoutes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: ProductList },
      { path: 'add', component: SubmitProductComponent, canActivate: [adminGuard] },
      { path: 'edit/:id', component: SubmitProductComponent, canActivate: [adminGuard] },
      { path: ':id', component: ProductDetailsComponent },
    ],
  },
];