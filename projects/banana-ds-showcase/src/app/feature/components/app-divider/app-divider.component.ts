import { Component } from '@angular/core';
import { DsCodeHighlightComponent, DsDividerComponent } from 'banana-ds';

@Component({
  selector: 'app-divider',
  imports: [DsCodeHighlightComponent, DsDividerComponent],
  templateUrl: './app-divider.component.html',
})
export class AppDividerComponent {
  dividerCode = '<ds-divider></ds-divider>';
}
