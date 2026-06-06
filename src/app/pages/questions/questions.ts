import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { QuestionService } from '../../services/question.service';
import { Question } from '../../models/question.model';

@Component({
  selector: 'app-questions',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './questions.html',
  styleUrl: './questions.scss'
})
export class Questions implements OnInit {

  questionListId!: number;
  questions: Question[] = [];

  newQuestionText = '';
  newDifficulty = 'EASY';

  constructor(
    private route: ActivatedRoute,
    private questionService: QuestionService,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.questionListId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadQuestions();
  }

  loadQuestions(): void {
    this.questionService.getQuestionsByListId(this.questionListId).subscribe({
      next: (data) => {
        this.questions = data;
        this.changeDetectorRef.detectChanges();
      },
      error: (error) => {
        console.error('Error loading questions', error);
      }
    });
  }

  addQuestion(): void {
    if (!this.newQuestionText.trim()) {
      return;
    }

    const request = {
      questionText: this.newQuestionText,
      difficulty: this.newDifficulty,
      active: true
    };

    this.questionService.addQuestionToList(this.questionListId, request).subscribe({
      next: () => {
        this.newQuestionText = '';
        this.newDifficulty = 'EASY';
        this.changeDetectorRef.detectChanges();
        this.loadQuestions();
      },
      error: (error) => {
        console.error('Error adding question', error);
      }
    });
  }

  deleteQuestion(id: number): void {
    this.questionService.deleteQuestion(id).subscribe({
      next: () => {
        this.changeDetectorRef.detectChanges();
        this.loadQuestions();
      },
      error: (error) => {
        console.error('Error deleting question', error);
      }
    });
  }
}
