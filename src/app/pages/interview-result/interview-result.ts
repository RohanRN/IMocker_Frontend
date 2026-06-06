import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { InterviewStatus, InterviewSummary } from '../../models/interview-response.model';
import { InterviewSessionService } from '../../services/interview-session.service';

@Component({
  selector: 'app-interview-result',
  imports: [CommonModule, RouterLink],
  templateUrl: './interview-result.html',
  styleUrl: './interview-result.scss',
})
export class InterviewResult implements OnInit {
  private readonly interviewSessionService = inject(InterviewSessionService);
  private readonly router = inject(Router);

  readonly summary = this.interviewSessionService.summary;

  ngOnInit(): void {
    if (!this.summary()) {
      void this.router.navigate(['/interview/setup']);
    }
  }

  statusLabel(status: InterviewStatus): string {
    if (status === 'COULD_BE_BETTER') {
      return 'Can be better';
    }

    return status.charAt(0) + status.slice(1).toLowerCase();
  }

  statusClass(status: InterviewStatus): string {
    if (status === 'FAILED') {
      return 'status-failed';
    }

    if (status === 'COULD_BE_BETTER') {
      return 'status-better';
    }

    return 'status-perfect';
  }

  endedReasonLabel(summary: InterviewSummary): string {
    if (summary.endedReason === 'ALL_QUESTIONS') {
      return 'All questions completed';
    }

    if (summary.endedReason === 'MANUAL') {
      return 'Ended manually';
    }

    return 'Total session time ended';
  }

  formatTime(totalSeconds: number): string {
    const safeSeconds = Math.max(totalSeconds, 0);
    const minutes = Math.floor(safeSeconds / 60);
    const seconds = safeSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}
