import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagementView } from './management-view';

describe('ManagementView', () => {
  let component: ManagementView;
  let fixture: ComponentFixture<ManagementView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagementView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManagementView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
