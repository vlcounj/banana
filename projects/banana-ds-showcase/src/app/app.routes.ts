import { Routes } from '@angular/router';
import { HomeComponent } from './core/components/home/home.component';
import { AppButtonComponent } from './feature/components/app-button/app-button.component';
import { AppCodeHighlightComponent } from './feature/components/app-code-highlight/app-code-highlight.component';
import { AppDividerComponent } from './feature/components/app-divider/app-divider.component';
import { AppMenuButtonComponent } from './feature/components/app-menu-button/app-menu-button.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'button',
    component: AppButtonComponent,
  },
  {
    path: 'code-highlight',
    component: AppCodeHighlightComponent,
  },
  {
    path: 'divider',
    component: AppDividerComponent,
  },
  {
    path: 'menu-button',
    component: AppMenuButtonComponent,
  },
];
