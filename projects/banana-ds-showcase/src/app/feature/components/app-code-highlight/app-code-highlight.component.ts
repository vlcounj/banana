import { Component } from '@angular/core';
import { DsCodeHighlightComponent } from 'banana-ds';

@Component({
  selector: 'app-code-highlight',
  imports: [DsCodeHighlightComponent],
  templateUrl: './app-code-highlight.component.html',
})
export class AppCodeHighlightComponent {
  code = '<ds-code-highlight ' + '[code]="code"' + '></ds-code-highlight>';
}
