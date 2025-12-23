import { Component, input } from '@angular/core';
import { HighlightLineNumbers } from 'ngx-highlightjs/line-numbers';
import { HighlightAuto } from 'ngx-highlightjs';
import { MatIcon } from '@angular/material/icon';
import { CdkCopyToClipboard } from '@angular/cdk/clipboard';
import { MatTooltip } from '@angular/material/tooltip';

@Component({
  selector: 'ds-code-highlight',
  imports: [
    HighlightLineNumbers,
    HighlightAuto,
    MatIcon,
    CdkCopyToClipboard,
    MatTooltip,
  ],
  templateUrl: './ds-code-highlight.component.html',
  styleUrl: './ds-code-highlight.component.scss',
})
export class DsCodeHighlightComponent {
  code = input.required<string>();
  lineNumbers = input<boolean>(true);
  showCopyButton = input<boolean>(true);
}
