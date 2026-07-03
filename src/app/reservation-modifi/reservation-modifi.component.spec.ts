import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationModifiComponent } from './reservation-modifi.component';

describe('ReservationModifiComponent', () => {
  let component: ReservationModifiComponent;
  let fixture: ComponentFixture<ReservationModifiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationModifiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReservationModifiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
