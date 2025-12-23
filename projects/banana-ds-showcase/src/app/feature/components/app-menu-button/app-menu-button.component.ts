import { Component } from '@angular/core';
import { DsCodeHighlightComponent, DsMenuButtonComponent } from 'banana-ds';

@Component({
  selector: 'app-app-menu-button',
  imports: [DsCodeHighlightComponent, DsMenuButtonComponent],
  templateUrl: './app-menu-button.component.html',
})
export class AppMenuButtonComponent {
  menuButtonCode =
    '<ds-menu-button\n' +
    ' label="Menu Button"\n' +
    ' [items]="[\n' +
    "   { label: 'Item 1' },\n" +
    '   { \n' +
    "     label: 'Item 2', \n" +
    '     children: [\n' +
    "       { label: 'Item 2.1' }\n" +
    '     ] \n' +
    '   },\n' +
    ' ]"\n' +
    '></ds-menu-button>';
}
