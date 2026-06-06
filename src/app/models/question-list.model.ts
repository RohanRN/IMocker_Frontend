export interface QuestionList {
  id: number;
  title: string;
  description: string;
  questionCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionListRequest {
  title: string;
  description: string;
}