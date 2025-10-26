import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssetsTypesListView } from './assets-types-list-view';

describe('AssetsTypesListView', () => {
  let component: AssetsTypesListView;
  let fixture: ComponentFixture<AssetsTypesListView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssetsTypesListView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssetsTypesListView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
