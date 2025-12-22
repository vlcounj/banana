import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BananaDsService, DsButtonComponent } from 'banana-ds';
import { LeftMenuComponent } from './core/components/left-menu/left-menu.component';
import { HighlightLoader } from 'ngx-highlightjs';

const themeAndroidStudio: string =
  'assets/highlightjs/styles/androidstudio.css';
const themeGithub: string = 'assets/highlightjs/styles/github.css';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DsButtonComponent, LeftMenuComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private dsService = inject(BananaDsService);
  private hljsLoader = inject(HighlightLoader);

  private currentTheme = this.dsService.getTheme();

  protected readonly title = signal('banana-ds-showcase');

  constructor() {
    this.setHighlightTheme();
  }

  switchConfigTheme() {
    this.dsService.switchTheme();
    this.setHighlightTheme();
  }

  setHighlightTheme() {
    this.currentTheme = this.dsService.getTheme();
    this.hljsLoader.setTheme(
      this.currentTheme() === 'dark' ? themeAndroidStudio : themeGithub,
    );
  }
}
