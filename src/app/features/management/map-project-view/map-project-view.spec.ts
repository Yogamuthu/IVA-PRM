import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapProjectView } from './map-project-view';

describe('MapProjectView', () => {
  let component: MapProjectView;
  let fixture: ComponentFixture<MapProjectView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapProjectView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MapProjectView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
