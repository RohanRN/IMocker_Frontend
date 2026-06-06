# Future Notes

This file tracks non-breaking improvements we may want to handle later. It should stay focused on useful cleanup, not every small concern.

## Improve Change Detection Pattern

Current state:
- `question-lists.ts` and `questions.ts` manually call `ChangeDetectorRef.detectChanges()` after HTTP responses.
- This fixes the immediate UI issue, but it repeats code and is not the cleanest long-term pattern.

Better future options:
- Use Angular signals for component state.
- Use observable fields with the `async` pipe in templates.
- Review whether the app should use zone-based or zoneless Angular behavior intentionally.

Preferred direction:
- Refactor page state to signals as the app grows.

Example direction:

```ts
questionLists = signal<QuestionList[]>([]);

this.questionListService.getAllQuestionLists().subscribe({
  next: (data) => this.questionLists.set(data)
});
```

Then the template reads the signal value instead of relying on manual change detection.

## Consider A Development API Proxy

Current state:
- Angular services call Spring Boot directly with `http://localhost:8080`.

Future improvement:
- Add an Angular dev proxy so frontend calls can use relative URLs like `/api/question-lists`.

Benefit:
- Avoids local CORS friction.
- Keeps service URLs cleaner.
- Makes dev/prod environment changes easier later.

## Keep Component Naming Consistent

Current state:
- Angular 21 generated shorter file names such as `questions.ts`.
- Some edits used older-style names such as `QuestionsComponent` or `*.component.html`.

Future convention:
- Either keep Angular 21 short names everywhere, or intentionally rename components/files to the classic `*.component.ts` style.
- Avoid mixing both styles in the same feature folder.

## Persist Interview Sessions

Current state:
- The mock interview session is stored in memory by `InterviewSessionService`.
- Refreshing the browser during an interview loses timer state, responses, and result state.

Future options:
- Store active session state in `sessionStorage`.
- Store completed interview attempts in the backend.
- Add a resume flow for interrupted sessions.

## Add Route Guards For Interview Pages

Current state:
- Runner/result pages redirect themselves if no interview session exists.

Future improvement:
- Add route guards for `/interview/run` and `/interview/result`.

Benefit:
- Keeps invalid navigation logic out of page components.
- Makes route behavior easier to reason about.

## Confirm The Default Route

Current state:
- The default route redirects to `get_smart`.
- No `get_smart` route is currently defined.

Future action:
- Decide whether the app should open on `/question-lists`, `/interview/setup`, or a new dashboard route.
- Update `src/app/app.routes.ts` accordingly.

## Store Interview Results In The Backend

Current state:
- Interview scoring happens only in the frontend.

Future improvement:
- Add backend persistence for interview attempts.
- Store topic, question responses, scoring choices, durations, and final score.

Benefit:
- Users can review previous mock interviews.
- Results survive refreshes and browser restarts.
