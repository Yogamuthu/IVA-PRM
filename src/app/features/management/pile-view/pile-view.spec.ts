import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PileView } from './pile-view';

describe('PileView', () => {
  let component: PileView;
  let fixture: ComponentFixture<PileView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PileView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PileView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
