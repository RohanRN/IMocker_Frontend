import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionLists } from './question-lists';

describe('QuestionLists', () => {
  let component: QuestionLists;
  let fixture: ComponentFixture<QuestionLists>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionLists],
    }).compileComponents();

    fixture = TestBed.createComponent(QuestionLists);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
