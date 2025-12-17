import { inject, Injectable, InjectionToken } from '@angular/core';
import { DsConfig } from '../interfaces/ds-config.interface';

export const CONFIG_TOKEN = new InjectionToken<DsConfig>('config');

@Injectable({
  providedIn: 'root',
})
export class BananaDsService {
  private config = inject<DsConfig>(CONFIG_TOKEN);

  constructor() {
    console.log(this.config);
  }
}

/*
// In your module or wherever you provide the config
{
  provide: CONFIG_TOKEN,
  useValue: yourConfigObject
}
*/
