import {
  EnvironmentProviders,
  importProvidersFrom,
  makeEnvironmentProviders,
} from '@angular/core';
import { provideHighlightOptions } from 'ngx-highlightjs';
import { BananaDsService } from '../services/banana-ds.service';

export function provideBananaDs(): EnvironmentProviders {
  return makeEnvironmentProviders([
    importProvidersFrom(BananaDsService),
    provideHighlightOptions({
      lineNumbersLoader: () => import('ngx-highlightjs/line-numbers'),
      coreLibraryLoader: () => import('highlight.js/lib/core'),
      languages: {
        typescript: () => import('highlight.js/lib/languages/typescript'),
        css: () => import('highlight.js/lib/languages/css'),
        xml: () => import('highlight.js/lib/languages/xml'),
      },
    }),
  ]);
}
