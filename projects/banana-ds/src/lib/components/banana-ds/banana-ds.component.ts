import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'lib-banana-ds',
  imports: [],
  template: ` <p>banana-ds works!</p> `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BananaDsComponent {}
