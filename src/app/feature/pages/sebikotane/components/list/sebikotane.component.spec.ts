import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SebikotaneComponent } from './sebikotane.component';

describe('SebikotaneComponent', () => {
  let component: SebikotaneComponent;
  let fixture: ComponentFixture<SebikotaneComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SebikotaneComponent]
    });
    fixture = TestBed.createComponent(SebikotaneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
