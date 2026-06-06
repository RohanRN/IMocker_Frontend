# Architecture

This document explains how the Smart UI Angular app is currently structured and how the main flows work.

## Purpose

Smart UI is a mock interview preparation frontend. It lets a user:

- Create and manage question lists.
- Add questions under each list.
- Start a timed mock interview from a selected topic.
- Evaluate each answer as Failed, Can be better, or Perfect.
- View a score summary at the end of the session.

The frontend expects a Spring Boot backend at `http://localhost:8080`.

## Tech Stack

- Angular 21
- Standalone components
- Angular Router
- Angular HttpClient
- SCSS
- Signals for the interview session and some page state

## App Shell

Entry files:

- `src/main.ts` bootstraps the Angular app.
- `src/app/app.ts` declares the root standalone component.
- `src/app/app.html` contains the sidebar navigation and `<router-outlet>`.
- `src/app/app.scss` styles the shell layout.
- `src/styles.scss` contains global base styles.

The root app does not own business logic. It mainly provides layout and routing.

## Routes

Route definitions live in `src/app/app.routes.ts`.

Current main routes:

- `/question-lists` shows all question lists.
- `/question-lists/:id/questions` shows questions for one question list.
- `/interview/setup` starts the mock interview setup flow.
- `/interview/run` runs the active mock interview.
- `/interview/result` shows the completed interview result.

Note:
- The default route currently redirects to `get_smart`. If that route is not intended, update the default redirect to an existing route such as `question-lists` or `interview/setup`.

## Folder Structure

Important app folders:

- `src/app/pages`: routed screens.
- `src/app/services`: API services and client-side session state.
- `src/app/models`: shared TypeScript interfaces and types.

Each page generally has:

- `.ts` for component logic.
- `.html` for the template.
- `.scss` for page-specific styling.
- `.spec.ts` generated test file.

## Question List Flow

Main files:

- `src/app/pages/question-lists/question-lists.ts`
- `src/app/pages/question-lists/question-lists.html`
- `src/app/services/question-list.service.ts`
- `src/app/models/question-list.model.ts`

Flow:

1. The page loads question lists from the backend.
2. The user can add a new list.
3. The user can delete a list.
4. The user can click View Questions to navigate to `/question-lists/:id/questions`.

Backend service methods:

- `getAllQuestionLists()`
- `getQuestionListById(id)`
- `createQuestionList(request)`
- `updateQuestionList(id, request)`
- `deleteQuestionList(id)`

## Questions Flow

Main files:

- `src/app/pages/questions/questions.ts`
- `src/app/pages/questions/questions.html`
- `src/app/services/question.service.ts`
- `src/app/models/question.model.ts`

Flow:

1. The route provides the question list id.
2. The page loads questions for that list.
3. The user can add a question.
4. The user can delete a question.

Backend service methods:

- `addQuestionToList(questionListId, request)`
- `getQuestionsByListId(questionListId)`
- `getActiveQuestionsByListId(questionListId)`
- `updateQuestion(id, request)`
- `deleteQuestion(id)`

## Mock Interview Flow

The mock interview is split across three routed pages.

### Setup

Main file:

- `src/app/pages/interview-setup/interview-setup.ts`

Responsibilities:

- Load available topics from question lists.
- Let the user select a topic.
- Let the user set total session duration.
- Let the user set per-question duration.
- Load active questions for the selected topic.
- Start a client-side interview session.
- Navigate to `/interview/run`.

### Runner

Main file:

- `src/app/pages/interview-runner/interview-runner.ts`

Responsibilities:

- Read the active session config.
- Display one question at a time.
- Maintain total timer.
- Maintain per-question timer.
- Record self-evaluation for each question.
- Auto-mark a question as Failed when the question timer ends.
- End the session when all questions are completed or total time expires.
- Navigate to `/interview/result`.

Scoring choices:

- Failed: 0 points
- Can be better: 1 point
- Perfect: 2 points

### Result

Main file:

- `src/app/pages/interview-result/interview-result.ts`

Responsibilities:

- Read the completed session summary.
- Show percentage and point score.
- Show counts for Failed, Can be better, and Perfect.
- Show per-question review.
- Let the user start another interview.

## Session State

Main file:

- `src/app/services/interview-session.service.ts`

This service stores the in-progress interview in memory using Angular signals.

It tracks:

- Selected topic.
- Total duration.
- Per-question duration.
- Questions for the session.
- User responses.
- Final summary.

Important limitation:

- The session is client-side memory only. Refreshing the browser during a mock interview will lose the current session.

## Backend Integration

Current service base URLs:

- `QuestionListService`: `http://localhost:8080/api/question-lists`
- `QuestionService`: `http://localhost:8080/api`

Expected backend endpoints include:

- `GET /api/question-lists`
- `POST /api/question-lists`
- `DELETE /api/question-lists/{id}`
- `GET /api/question-lists/{id}/questions`
- `GET /api/question-lists/{id}/questions/active`
- `POST /api/question-lists/{id}/questions`
- `DELETE /api/questions/{id}`

## Current Data Ownership

Backend-owned:

- Question lists.
- Questions.
- Active/inactive question status.

Frontend-owned:

- Selected interview topic.
- Timer state.
- Per-question self-evaluation.
- Interview score summary.

## Build And Run

Install dependencies:

```bash
npm install
```

Start local dev server:

```bash
npm start
```

Build:

```bash
npm run build
```
