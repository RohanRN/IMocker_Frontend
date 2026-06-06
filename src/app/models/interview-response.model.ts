export type InterviewStatus = 'FAILED' | 'COULD_BE_BETTER' | 'PERFECT';

export interface InterviewResponse {
  questionId: number;
  questionText: string;
  status: InterviewStatus;
  timeTakenSeconds: number;
}

export interface InterviewSummary {
  topicTitle: string;
  totalQuestions: number;
  attemptedQuestions: number;
  failedCount: number;
  canBeBetterCount: number;
  perfectCount: number;
  score: number;
  maxScore: number;
  percentage: number;
  totalDurationSeconds: number;
  questionDurationSeconds: number;
  endedReason: 'ALL_QUESTIONS' | 'TOTAL_TIME' | 'MANUAL';
  responses: InterviewResponse[];
}
