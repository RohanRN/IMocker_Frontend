export interface Question {
  id: number;
  questionListId: number;
  questionText: string;
  difficulty: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionRequest {
  questionText: string;
  difficulty: string;
  active?: boolean;
}