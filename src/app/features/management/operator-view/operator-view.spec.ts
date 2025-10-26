import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperatorView } from './operator-view';

describe('OperatorView', () => {
  let component: OperatorView;
  let fixture: ComponentFixture<OperatorView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OperatorView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OperatorView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
