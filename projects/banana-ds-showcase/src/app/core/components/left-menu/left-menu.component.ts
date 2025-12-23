import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { CdkMenu, CdkMenuItem } from '@angular/cdk/menu';
import { LeftMenuConfig } from '../../interfaces/left-menu.interface';
import { filter } from 'rxjs';

@Component({
  selector: 'app-left-menu',
  imports: [RouterLink, CdkMenu, CdkMenuItem],
  templateUrl: './left-menu.component.html',
  styleUrl: './left-menu.component.scss',
})
export class LeftMenuComponent {
  router = inject(Router);

  selectedItem = signal('');
  menu: LeftMenuConfig = {
    isFirstItemHome: true,
    items: [
      {
        label: 'Domů',
        routerLink: '/',
      },
      {
        label: 'Button',
        routerLink: 'button',
      },
      {
        label: 'Code highlight',
        routerLink: 'code-highlight',
      },
      {
        label: 'Divider',
        routerLink: 'divider',
      },
      {
        label: 'Menu button',
        routerLink: 'menu-button',
      },
    ],
  };

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        let currentPath = this.router.url.replace('/', '');
        if (currentPath === '') {
          currentPath = '/';
        }
        this.selectedItem.set(currentPath);
      });
  }

  selectItem(link: string) {
    this.selectedItem.set(link);
  }
}
