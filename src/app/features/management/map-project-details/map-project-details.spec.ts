import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapProjectDetails } from './map-project-details';

describe('MapProjectDetails', () => {
  let component: MapProjectDetails;
  let fixture: ComponentFixture<MapProjectDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapProjectDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MapProjectDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
