import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MakeDonComponent } from './make-don.component';

describe('FaireDonComponent', () => {
  let component: MakeDonComponent;
  let fixture: ComponentFixture<MakeDonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MakeDonComponent]
    });
    fixture = TestBed.createComponent(MakeDonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
