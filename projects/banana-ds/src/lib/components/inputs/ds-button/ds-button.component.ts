import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DsInputBaseComponent } from '../ds-input-base/ds-input-base.component';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'ds-button',
  templateUrl: './ds-button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./ds-button.component.scss'],
  imports: [MatButtonModule, MatSlideToggleModule],
})
export class DsButtonComponent extends DsInputBaseComponent {
  readonly label = input.required<string>();
}
