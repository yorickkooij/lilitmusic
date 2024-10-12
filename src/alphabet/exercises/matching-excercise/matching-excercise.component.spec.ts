import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatchingExcerciseComponent } from './matching-excercise.component';

describe('MatchingExcerciseComponent', () => {
  let component: MatchingExcerciseComponent;
  let fixture: ComponentFixture<MatchingExcerciseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MatchingExcerciseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatchingExcerciseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
