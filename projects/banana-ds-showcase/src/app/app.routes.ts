import { Routes } from '@angular/router';
import { HomeComponent } from './core/components/home/home.component';
import { AppButtonComponent } from './feature/components/app-button/app-button.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'button',
    component: AppButtonComponent,
  },
];
