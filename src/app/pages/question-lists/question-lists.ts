import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { QuestionListService } from '../../services/question-list.service';
import { QuestionList } from '../../models/question-list.model';

@Component({
  selector: 'app-question-lists',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './question-lists.html',
  styleUrl: './question-lists.scss'
})
export class QuestionLists implements OnInit {

  questionLists: QuestionList[] = [];

  newTitle = '';
  newDescription = '';

  constructor(
    private questionListService: QuestionListService,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadQuestionLists();
  }

  loadQuestionLists(): void {
    this.questionListService.getAllQuestionLists().subscribe({
      next: (data) => {
        this.questionLists = data;
        this.changeDetectorRef.detectChanges();
      },
      error: (error) => {
        console.error('Error loading question lists', error);
      }
    });
  }

  createQuestionList(): void {
    if (!this.newTitle.trim()) {
      return;
    }

    const request = {
      title: this.newTitle,
      description: this.newDescription
    };

    this.questionListService.createQuestionList(request).subscribe({
      next: () => {
        this.newTitle = '';
        this.newDescription = '';
        this.changeDetectorRef.detectChanges();
        this.loadQuestionLists();
      },
      error: (error) => {
        console.error('Error creating question list', error);
      }
    });
  }

  deleteQuestionList(id: number): void {
    this.questionListService.deleteQuestionList(id).subscribe({
      next: () => {
        this.changeDetectorRef.detectChanges();
        this.loadQuestionLists();
      },
      error: (error) => {
        console.error('Error deleting question list', error);
      }
    });
  }
}
