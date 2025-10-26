import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssetsListView } from './assets-list-view';

describe('AssetsListView', () => {
  let component: AssetsListView;
  let fixture: ComponentFixture<AssetsListView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssetsListView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssetsListView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
