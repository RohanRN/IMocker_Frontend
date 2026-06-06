import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterviewRunner } from './interview-runner';

describe('InterviewRunner', () => {
  let component: InterviewRunner;
  let fixture: ComponentFixture<InterviewRunner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterviewRunner],
    }).compileComponents();

    fixture = TestBed.createComponent(InterviewRunner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
