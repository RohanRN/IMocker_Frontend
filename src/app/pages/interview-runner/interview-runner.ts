import { Component, computed, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { InterviewStatus } from '../../models/interview-response.model';
import { InterviewSessionService } from '../../services/interview-session.service';

@Component({
  selector: 'app-interview-runner',
  imports: [CommonModule],
  templateUrl: './interview-runner.html',
  styleUrl: './interview-runner.scss',
})
export class InterviewRunner implements OnInit, OnDestroy {
  private readonly interviewSessionService = inject(InterviewSessionService);
  private readonly router = inject(Router);

  readonly config = this.interviewSessionService.config;
  readonly currentIndex = signal(0);
  readonly totalRemainingSeconds = signal(0);
  readonly questionRemainingSeconds = signal(0);
  readonly currentQuestionLimitSeconds = signal(0);

  readonly currentQuestion = computed(() => {
    const config = this.config();
    return config?.questions[this.currentIndex()] ?? null;
  });

  readonly progressText = computed(() => {
    const config = this.config();

    if (!config) {
      return '0 / 0';
    }

    return `${this.currentIndex() + 1} / ${config.questions.length}`;
  });

  private timerId: ReturnType<typeof setInterval> | null = null;
  private isFinished = false;

  ngOnInit(): void {
    const config = this.config();

    if (!config) {
      void this.router.navigate(['/interview/setup']);
      return;
    }

    this.totalRemainingSeconds.set(config.totalDurationSeconds);
    this.resetQuestionTimer();
    this.startTimer();
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  selectStatus(status: InterviewStatus): void {
    this.answerCurrentQuestion(status);
  }

  finishNow(): void {
    this.finishInterview('MANUAL');
  }

  formatTime(totalSeconds: number): string {
    const safeSeconds = Math.max(totalSeconds, 0);
    const minutes = Math.floor(safeSeconds / 60);
    const seconds = safeSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  private startTimer(): void {
    this.stopTimer();

    this.timerId = setInterval(() => {
      if (this.totalRemainingSeconds() <= 1) {
        this.totalRemainingSeconds.set(0);
        this.questionRemainingSeconds.set(0);
        this.answerCurrentQuestion('FAILED', true);
        this.finishInterview('TOTAL_TIME');
        return;
      }

      this.totalRemainingSeconds.update((seconds) => seconds - 1);

      if (this.questionRemainingSeconds() <= 1) {
        this.questionRemainingSeconds.set(0);
        this.answerCurrentQuestion('FAILED', true);
        return;
      }

      this.questionRemainingSeconds.update((seconds) => seconds - 1);
    }, 1000);
  }

  private answerCurrentQuestion(status: InterviewStatus, timedOut = false): void {
    if (this.isFinished) {
      return;
    }

    const question = this.currentQuestion();

    if (!question) {
      this.finishInterview('ALL_QUESTIONS');
      return;
    }

    const timeTakenSeconds = timedOut
      ? this.currentQuestionLimitSeconds()
      : this.currentQuestionLimitSeconds() - this.questionRemainingSeconds();

    this.interviewSessionService.recordResponse(
      question,
      status,
      Math.max(timeTakenSeconds, 0)
    );

    this.moveToNextQuestion();
  }

  private moveToNextQuestion(): void {
    const config = this.config();

    if (!config || this.currentIndex() + 1 >= config.questions.length) {
      this.finishInterview('ALL_QUESTIONS');
      return;
    }

    if (this.totalRemainingSeconds() <= 0) {
      this.finishInterview('TOTAL_TIME');
      return;
    }

    this.currentIndex.update((index) => index + 1);
    this.resetQuestionTimer();
  }

  private resetQuestionTimer(): void {
    const config = this.config();

    if (!config) {
      return;
    }

    const limit = Math.min(config.questionDurationSeconds, this.totalRemainingSeconds());
    this.currentQuestionLimitSeconds.set(limit);
    this.questionRemainingSeconds.set(limit);
  }

  private finishInterview(endedReason: 'ALL_QUESTIONS' | 'TOTAL_TIME' | 'MANUAL'): void {
    if (this.isFinished) {
      return;
    }

    this.isFinished = true;
    this.stopTimer();
    this.interviewSessionService.finishSession(endedReason);
    void this.router.navigate(['/interview/result']);
  }

  private stopTimer(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}
