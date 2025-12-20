import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import { BANANA_DS_CONFIG_TOKEN, BananaDsService } from 'banana-ds';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    importProvidersFrom(BananaDsService),
    {
      provide: BANANA_DS_CONFIG_TOKEN,
      useValue: {
        theme: 'dark',
      },
    },
  ],
};
