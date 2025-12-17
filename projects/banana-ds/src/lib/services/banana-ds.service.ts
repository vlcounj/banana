import {Inject, Injectable} from '@angular/core';
import {DsConfig} from '../interfaces/ds-config.interface';



@Injectable({
  providedIn: 'root'
})
export class BananaDsService {

  constructor(@Inject('config') private config: DsConfig) {
    console.log(config);
  }
}
