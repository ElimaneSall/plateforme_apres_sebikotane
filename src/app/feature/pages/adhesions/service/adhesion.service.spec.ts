import { TestBed } from '@angular/core/testing';

import { DevenirMembreService } from './adhesion.service';

describe('DevenirMembreService', () => {
  let service: DevenirMembreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DevenirMembreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
