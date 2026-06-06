import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Question, QuestionRequest } from '../models/question.model';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {

  private readonly baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  addQuestionToList(questionListId: number, request: QuestionRequest): Observable<Question> {
    return this.http.post<Question>(
      `${this.baseUrl}/question-lists/${questionListId}/questions`,
      request
    );
  }

  getQuestionsByListId(questionListId: number): Observable<Question[]> {
    return this.http.get<Question[]>(
      `${this.baseUrl}/question-lists/${questionListId}/questions`
    );
  }

  getActiveQuestionsByListId(questionListId: number): Observable<Question[]> {
    return this.http.get<Question[]>(
      `${this.baseUrl}/question-lists/${questionListId}/questions/active`
    );
  }

  updateQuestion(id: number, request: QuestionRequest): Observable<Question> {
    return this.http.put<Question>(`${this.baseUrl}/questions/${id}`, request);
  }

  deleteQuestion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/questions/${id}`);
  }
}