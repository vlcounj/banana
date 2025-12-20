import {
  DOCUMENT,
  inject,
  Injectable,
  InjectionToken,
  signal,
  WritableSignal,
} from '@angular/core';
import { DsConfig } from '../interfaces/ds-config.interface';

export const BANANA_DS_CONFIG_TOKEN = new InjectionToken<DsConfig>('config', {
  providedIn: 'root',
  factory: () => {
    return { theme: 'dark' };
  },
});

@Injectable({
  providedIn: 'root',
})
export class BananaDsService {
  private theme: WritableSignal<string> = signal('dark');
  private dsConfig = inject<DsConfig>(BANANA_DS_CONFIG_TOKEN);
  private config: DsConfig = this.dsConfig;
  private document = inject<Document>(DOCUMENT);

  constructor() {
    this.setTheme(this.config);
  }

  public getTheme() {
    return this.theme;
  }

  public switchTheme() {
    this.setConfig({
      theme: this.theme() === 'light' ? 'dark' : 'light',
    });
  }

  private setConfig(config: DsConfig): void {
    this.setTheme(config, false);
  }

  private setTheme(config: DsConfig, initConfig: boolean = true): void {
    this.config = config;
    if (this.config.theme !== 'dark' && this.config.theme !== 'light') {
      console.error(
        'Unexpected default theme: ' +
          this.config.theme +
          " | Should be 'dark' or 'light'",
      );
      return;
    }

    // setting theme
    if (!initConfig) {
      window.localStorage.setItem('ds-theme', config.theme);
    }

    this.theme.set(this.config.theme);
    if (typeof window !== 'undefined' && window.localStorage) {
      const theme = window.localStorage.getItem('ds-theme');

      if (theme) {
        this.theme.set(theme);
      } else {
        window.localStorage.setItem('ds-theme', this.config.theme);
      }
      this.document.documentElement.setAttribute('theme', this.theme());
    }
  }
}
