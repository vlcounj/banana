import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';

import { DsInputBaseComponent } from '../ds-input-base/ds-input-base.component';
import { MatButton } from '@angular/material/button';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { MenuButtonItem } from '../../../interfaces/button-menu/button-menu-item.interface';
import { MatIcon } from '@angular/material/icon';
import { DsDividerComponent } from '../../ds-divider/ds-divider.component';

/**
 * max 2 levels of nested menu items
 */
@Component({
  selector: 'ds-menu-button',
  templateUrl: './ds-menu-button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatButton,
    MatMenuTrigger,
    MatMenuModule,
    DsDividerComponent,
    MatIcon,
  ],
})
export class DsMenuButtonComponent extends DsInputBaseComponent {
  readonly noItemButtonClick = output();
  readonly label = input.required<string>();
  readonly items = model<MenuButtonItem[]>([]);

  noItemButtonClicked() {
    this.noItemButtonClick.emit();
  }
}
