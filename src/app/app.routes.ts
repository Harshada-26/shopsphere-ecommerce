import { Routes } from '@angular/router';
import { OrdersComponent } from './pages/orders/orders';
import { AdminComponent } from './pages/admin/admin';
import { WishlistComponent } from './pages/wishlist/wishlist';
import { CheckoutComponent } from './pages/checkout/checkout';
import { HomeComponent } from './pages/home/home';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { ProductsComponent } from './pages/products/products';
import { CartComponent } from './pages/cart/cart';
import { ProfileComponent } from './pages/profile/profile';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent,
  },
  {
    path: 'products',
    component: ProductsComponent,
  },
  {
    path: 'cart',
    component: CartComponent,
  },
  {
    path: 'profile',
    component: ProfileComponent,
  },
  {
    path: 'checkout',
    component: CheckoutComponent,
  },
  {
    path: 'orders',
    component: OrdersComponent,
  },
  {
    path: 'admin',
    component: AdminComponent,
  },
  {
    path: 'wishlist',
    component: WishlistComponent,
  },
];
