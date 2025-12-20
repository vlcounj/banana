import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  WritableSignal,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BananaDsService, DsButtonComponent } from 'banana-ds';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DsButtonComponent],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  public btnVariant: WritableSignal<'primary' | 'secondary' | 'tertiary'> =
    signal('primary');
  protected readonly title = signal('banana-ds-showcase');
  private dsService = inject(BananaDsService);

  switchConfigTheme() {
    this.dsService.switchTheme();
  }

  switchVariant() {
    switch (this.btnVariant()) {
      case 'primary':
        this.btnVariant.set('secondary');
        break;
      case 'secondary':
        this.btnVariant.set('tertiary');
        break;
      case 'tertiary':
        this.btnVariant.set('primary');
    }
  }
}
