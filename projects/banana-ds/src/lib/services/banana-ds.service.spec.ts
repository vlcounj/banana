import { TestBed } from '@angular/core/testing';

import { BananaDsService } from './banana-ds.service';

describe('BananaDsService', () => {
  let service: BananaDsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BananaDsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
