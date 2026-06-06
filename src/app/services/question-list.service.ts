import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { QuestionList, QuestionListRequest } from '../models/question-list.model';

@Injectable({
  providedIn: 'root'
})
export class QuestionListService {

  private readonly baseUrl = 'http://localhost:8080/api/question-lists';

  constructor(private http: HttpClient) {}

  getAllQuestionLists(): Observable<QuestionList[]> {
    return this.http.get<QuestionList[]>(this.baseUrl);
  }

  getQuestionListById(id: number): Observable<QuestionList> {
    return this.http.get<QuestionList>(`${this.baseUrl}/${id}`);
  }

  createQuestionList(request: QuestionListRequest): Observable<QuestionList> {
    return this.http.post<QuestionList>(this.baseUrl, request);
  }

  updateQuestionList(id: number, request: QuestionListRequest): Observable<QuestionList> {
    return this.http.put<QuestionList>(`${this.baseUrl}/${id}`, request);
  }

  deleteQuestionList(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}