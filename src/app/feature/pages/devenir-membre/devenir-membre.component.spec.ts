import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevenirMembreComponent } from './devenir-membre.component';

describe('DevenirMembreComponent', () => {
  let component: DevenirMembreComponent;
  let fixture: ComponentFixture<DevenirMembreComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DevenirMembreComponent]
    });
    fixture = TestBed.createComponent(DevenirMembreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
