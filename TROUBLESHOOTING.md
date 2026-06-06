# Troubleshooting

This file tracks unique issues we hit while setting up the Angular app and how they were fixed.

## Git Initialization Failed During `ng new`

Angular created the app and installed packages, but the automatic Git setup failed with permission errors under `.git`.

Impact:
- The Angular app was still usable.
- `npm run build` worked.
- Only Git staging/initial commit failed.

Resolution:
- We did not need Git immediately, so we left it alone.
- Future apps can skip Git setup during creation:

```bash
ng new my-app --routing --style=scss --skip-git
```

If GitHub is needed later, recreate or fix the Git repository then.

## Default Angular Starter Page Was Still Showing

The app routes were configured, but the generated Angular starter template was still present in `src/app/app.html`.

Cause:
- `app.html` had the full default Angular placeholder content above `<router-outlet />`.

Resolution:
- Replaced `src/app/app.html` with:

```html
<router-outlet />
```

## Route Imports Did Not Match Generated Component Files

Some route imports pointed to `*.component` files/classes, but this Angular 21 project generated shorter file/class names.

Examples:
- Actual file: `question-lists.ts`
- Actual class at the time: `QuestionLists`
- Incorrect import style: `question-lists.component`

Resolution:
- Updated `src/app/app.routes.ts` imports to match the actual exported class names and file paths.
- When class names changed later, updated the route import again to match the current export.

## Component Template Paths Did Not Match Actual Files

Some generated or edited components referenced templates/styles that did not exist.

Examples:
- Incorrect: `./questions.component.html`
- Actual: `./questions.html`

Resolution:
- Updated component metadata to use the actual files:

```ts
templateUrl: './questions.html',
styleUrl: './questions.scss'
```

The same pattern applies to other generated page components.

## View Updates Needed An Extra Click

Question lists and questions loaded from the backend, but the UI sometimes updated only after another click.

Cause:
- HTTP callbacks updated component fields, but the view was not refreshing immediately.

Temporary resolution:
- Added `ChangeDetectorRef` and called `detectChanges()` after HTTP results update component state.

Files touched:
- `src/app/pages/question-lists/question-lists.ts`
- `src/app/pages/questions/questions.ts`

Longer-term cleanup is tracked in `FUTURE_NOTES.md`.

## Scoring Layout Displayed In The Wrong Order

The interview setup scoring guide initially displayed as separate grid cells, which caused the labels and values to wrap awkwardly.

Example bad layout:
- `Failed 0 Can be better`
- `1 Perfect 2`

Cause:
- Each label and score value was rendered as an independent grid item.

Resolution:
- Grouped each scoring rule into a single `.score-item`.
- Updated the scoring grid to stack each item vertically.

Expected layout:

```text
Failed           0 points
Can be better    1 point
Perfect          2 points
```

## Interview Session State Is In Memory

The mock interview runner works through `InterviewSessionService`, which stores the active session in client-side memory.

Impact:
- Normal navigation from setup to runner to result works.
- Browser refresh during `/interview/run` or `/interview/result` loses the current session.

Current behavior:
- If no session exists, the runner/result pages redirect back to `/interview/setup`.

Future persistence options are tracked in `FUTURE_NOTES.md`.
