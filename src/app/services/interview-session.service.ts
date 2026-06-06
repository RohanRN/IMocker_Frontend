import { Injectable, signal } from '@angular/core';
import { Question } from '../models/question.model';
import { InterviewResponse, InterviewStatus, InterviewSummary } from '../models/interview-response.model';

export interface InterviewSessionConfig {
  questionListId: number;
  topicTitle: string;
  totalDurationSeconds: number;
  questionDurationSeconds: number;
  questions: Question[];
}

@Injectable({
  providedIn: 'root'
})
export class InterviewSessionService {
  readonly config = signal<InterviewSessionConfig | null>(null);
  readonly responses = signal<InterviewResponse[]>([]);
  readonly summary = signal<InterviewSummary | null>(null);

  startSession(config: InterviewSessionConfig): void {
    this.config.set(config);
    this.responses.set([]);
    this.summary.set(null);
  }

  recordResponse(question: Question, status: InterviewStatus, timeTakenSeconds: number): void {
    const response: InterviewResponse = {
      questionId: question.id,
      questionText: question.questionText,
      status,
      timeTakenSeconds
    };

    this.responses.update((responses) => [...responses, response]);
  }

  finishSession(endedReason: InterviewSummary['endedReason']): InterviewSummary | null {
    const config = this.config();

    if (!config) {
      return null;
    }

    const responses = this.responses();
    const perfectCount = responses.filter((response) => response.status === 'PERFECT').length;
    const canBeBetterCount = responses.filter((response) => response.status === 'COULD_BE_BETTER').length;
    const failedCount = responses.filter((response) => response.status === 'FAILED').length;
    const score = perfectCount * 2 + canBeBetterCount;
    const maxScore = Math.max(responses.length * 2, 1);
    const percentage = Math.round((score / maxScore) * 100);

    const summary: InterviewSummary = {
      topicTitle: config.topicTitle,
      totalQuestions: config.questions.length,
      attemptedQuestions: responses.length,
      failedCount,
      canBeBetterCount,
      perfectCount,
      score,
      maxScore,
      percentage,
      totalDurationSeconds: config.totalDurationSeconds,
      questionDurationSeconds: config.questionDurationSeconds,
      endedReason,
      responses
    };

    this.summary.set(summary);
    return summary;
  }
}
