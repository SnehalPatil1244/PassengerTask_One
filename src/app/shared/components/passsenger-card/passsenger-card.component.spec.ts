import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasssengerCardComponent } from './passsenger-card.component';

describe('PasssengerCardComponent', () => {
  let component: PasssengerCardComponent;
  let fixture: ComponentFixture<PasssengerCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PasssengerCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PasssengerCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
