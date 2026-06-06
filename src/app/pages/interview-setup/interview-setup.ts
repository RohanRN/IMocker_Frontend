import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { QuestionList } from '../../models/question-list.model';
import { QuestionListService } from '../../services/question-list.service';
import { QuestionService } from '../../services/question.service';
import { InterviewSessionService } from '../../services/interview-session.service';

@Component({
  selector: 'app-interview-setup',
  imports: [CommonModule, FormsModule],
  templateUrl: './interview-setup.html',
  styleUrl: './interview-setup.scss',
})
export class InterviewSetup implements OnInit {
  readonly questionLists = signal<QuestionList[]>([]);
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');

  selectedQuestionListId: number | null = null;
  totalDurationMinutes = 20;
  questionDurationSeconds = 120;

  constructor(
    private questionListService: QuestionListService,
    private questionService: QuestionService,
    private interviewSessionService: InterviewSessionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadQuestionLists();
  }

  loadQuestionLists(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.questionListService.getAllQuestionLists().subscribe({
      next: (questionLists) => {
        this.questionLists.set(questionLists);
        this.selectedQuestionListId = questionLists[0]?.id ?? null;
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Unable to load topics. Please check the backend and try again.');
        this.isLoading.set(false);
      }
    });
  }

  startInterview(): void {
    const selectedQuestionList = this.questionLists().find((list) => list.id === this.selectedQuestionListId);

    if (!selectedQuestionList) {
      this.errorMessage.set('Select a topic before starting the interview.');
      return;
    }

    if (this.totalDurationMinutes <= 0 || this.questionDurationSeconds <= 0) {
      this.errorMessage.set('Durations must be greater than zero.');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.questionService.getActiveQuestionsByListId(selectedQuestionList.id).subscribe({
      next: (questions) => {
        if (questions.length === 0) {
          this.errorMessage.set('This topic has no active questions yet.');
          this.isLoading.set(false);
          return;
        }

        this.interviewSessionService.startSession({
          questionListId: selectedQuestionList.id,
          topicTitle: selectedQuestionList.title,
          totalDurationSeconds: this.totalDurationMinutes * 60,
          questionDurationSeconds: this.questionDurationSeconds,
          questions
        });

        this.isLoading.set(false);
        void this.router.navigate(['/interview/run']);
      },
      error: () => {
        this.errorMessage.set('Unable to load questions for this topic.');
        this.isLoading.set(false);
      }
    });
  }
}
