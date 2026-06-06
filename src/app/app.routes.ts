import { Routes } from '@angular/router';
import { QuestionLists } from './pages/question-lists/question-lists';
import { Questions } from './pages/questions/questions';
import { InterviewSetup } from './pages/interview-setup/interview-setup';
import { InterviewRunner } from './pages/interview-runner/interview-runner';
import { InterviewResult } from './pages/interview-result/interview-result';

export const routes: Routes = [
  { path: '', redirectTo: 'get_smart', pathMatch: 'full' },
  { path: 'question-lists', component: QuestionLists },
  { path: 'question-lists/:id/questions', component: Questions },
  { path: 'interview/setup', component: InterviewSetup },
  { path: 'interview/run', component: InterviewRunner },
  { path: 'interview/result', component: InterviewResult }
];
