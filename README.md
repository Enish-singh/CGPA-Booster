# CGPA Booster

CGPA Booster is a frontend-only academic calculator for a 10-point, credit-weighted grading scale. Use it to calculate semester and cumulative averages or estimate the grades you need to reach a CGPA target.

## Features

| Page | Route | What you can do |
| --- | --- | --- |
| Home | `/` | Open either calculator tab or go directly to the target planner. |
| Calculator | `/calculator?tab=sgpa` or `/calculator?tab=cgpa` | Enter subjects or semesters, add and remove rows, and see the weighted average, total credits, and weighted points. |
| CGPA Booster | `/booster` | Estimate the minimum required future average and maximum possible final CGPA, then check whether the target is mathematically achievable. |

The calculators have independent browser drafts, inline validation, keyboard-accessible tabs, and responsive forms.

## Run locally

Install Node.js 20.19+ or 22.12+ with npm. From the project directory:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm test` | Run calculation and validation tests with the Node.js test runner. |
| `npm run build` | Build the production site into `dist/`. |
| `npm run preview` | Serve the built site locally for verification. |

The app uses React, Vite, JavaScript with JSX, Tailwind CSS v4, React Router DOM, and Lucide React.

## Formulas

- **SGPA** = sum of (subject credits × grade points) ÷ total subject credits.
- **CGPA** = sum of (semester credits × SGPA) ÷ total semester credits.
- **Required future average** = `(T × (D + R) − C × D) ÷ R`.
- **Maximum possible final CGPA** = `(C × D + 10 × R) ÷ (D + R)`.

In the planner, `C` is current CGPA, `T` is target CGPA, `D` is completed credits, and `R` is remaining credits. Feasibility uses the unrounded required average against 10, with a small floating-point tolerance. Calculator averages and maximum CGPA display to two decimals. The displayed minimum rounds upward to two decimals, and a negative minimum displays as 0.00.

Enter finite grades from 0 through 10 and positive whole-number credits. The planner requires completed and remaining credits. Results are estimates because institutions can apply different grading policies and reported GPAs may already be rounded.

## Draft storage

Drafts are stored on the current browser under `cgpa-booster:v1:sgpa`, `cgpa-booster:v1:cgpa`, and `cgpa-booster:v1:booster`. After a reload, use Calculate to see a result again. Reset returns the selected tool to its initial fields and clears its saved draft. The app can still calculate if browser storage is unavailable. Entries stay in the browser.

## Project structure

- `src/pages/` contains the three route screens.
- `src/components/` contains navigation, form controls, the reusable weighted calculator, and result cards.
- `src/hooks/useDraft.js` manages draft state.
- `src/utils/` contains calculations, validation, and localStorage access.
- `tests/calculations.test.js` covers the PRD examples, invalid values, and numeric boundaries.

## Deploy to Vercel

1. Push the project to your Git provider and import it as a new Vercel project.
2. Choose the **Vite** framework preset and a supported Node.js runtime such as Node.js 22.x.
3. Use `npm run build` as the build command and `dist` as the output directory. The project needs no environment variables.
4. Deploy, then open and refresh `/calculator?tab=cgpa` and `/booster` on the deployment URL.

The included `vercel.json` configures SPA routing for direct visits. See the [Vercel guide for Vite](https://vercel.com/docs/frameworks/frontend/vite).

## Verification

- All 14 Node.js tests and the production build passed. Tests cover every calculation example in the PRD, invalid inputs, zero grade points, floating-point boundaries, and overflow.
- Chromium checks covered direct routes and refreshes, add and remove actions, keyboard tab switching, validation focus, scoped resets, and draft recovery with normal, corrupted, and blocked storage.
- All routes fit at 320, 375, 768, 1024, and 1440 pixels without horizontal overflow. The browser run recorded zero console errors or external requests.
- Verification was local. A live Vercel deployment and screen-reader testing remain unverified.
