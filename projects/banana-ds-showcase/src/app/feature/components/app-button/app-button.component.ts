import { Component } from '@angular/core';
import { DsButtonComponent, DsCodeHighlightComponent } from 'banana-ds';

@Component({
  selector: 'app-button',
  imports: [DsButtonComponent, DsCodeHighlightComponent],
  templateUrl: './app-button.component.html',
  styleUrl: './app-button.component.scss',
})
export class AppButtonComponent {
  primaryButtonCode =
    '<ds-button\n' +
    ' variant="primary"\n' +
    ' label="Primary Button"\n' +
    ' (click)="handlePrimaryButtonClick()"\n' +
    '></ds-button>';

  handlePrimaryButtonClick() {
    alert('Primary button clicked!');
  }

  secondaryButtonCode =
    '<ds-button\n' +
    ' variant="secondary"\n' +
    ' label="Secondary Button"\n' +
    ' (click)="handleSecondaryButtonClick()"\n' +
    '></ds-button>';

  handleSecondaryButtonClick() {
    alert('Secondary button clicked!');
  }

  tertiaryButtonCode =
    '<ds-button\n' +
    ' variant="tertiary"\n' +
    ' label="Tertiary Button"\n' +
    ' (click)="handleSecondaryButtonClick()"\n' +
    '></ds-button>';

  handleTertiaryButtonClick() {
    alert('Tertiary button clicked!');
  }
}
