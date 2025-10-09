import { Routes } from '@angular/router';
import { Login } from './login/login';
import { App } from './app';
import { HomePage } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Login,
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'home',
    component: HomePage,
  },
];
