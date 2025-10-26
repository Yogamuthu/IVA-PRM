import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleListView } from './vehicle-list-view';

describe('VehicleListView', () => {
  let component: VehicleListView;
  let fixture: ComponentFixture<VehicleListView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleListView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehicleListView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
