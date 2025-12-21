import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  WritableSignal,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  BananaDsService,
  DsButtonComponent,
  DsMenuButtonComponent,
  MenuButtonItem,
} from 'banana-ds';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DsButtonComponent, DsMenuButtonComponent],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  public btnVariant: WritableSignal<'primary' | 'secondary' | 'tertiary'> =
    signal('primary');
  items: MenuButtonItem[] = [
    {
      label: 'item 1',
      icon: 'menu',
      onClick: () => this.switchConfigTheme(),
    },
    {
      label: 'item 2',
    },
    {
      label: 'item 3',
    },
    {
      label: 'item 4',
      children: [
        {
          label: 'item 4.1',
          onClick: () => this.switchConfigTheme(),
        },
        {
          label: 'item 4.2',
          icon: 'home',
        },
      ],
    },
  ];

  protected readonly title = signal('banana-ds-showcase');
  private dsService = inject(BananaDsService);

  switchConfigTheme() {
    this.dsService.switchTheme();
  }

  handleButtonClick() {
    console.log('clicked');
    this.switchConfigTheme();
  }
}
