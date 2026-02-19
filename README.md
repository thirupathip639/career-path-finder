# Career Path Finder — MVP

Minimal Next.js prototype for a Career Path Finder targeted at India.

Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

What this contains

- Frontend: simple onboarding form
- Backend: rule-based recommender at `/api/recommend`

Next steps

- Hook up a database and real datasets
- Improve recommendation engine (embeddings / LLM)
- Add auth and user profiles

Tests & CI

Run unit tests (Vitest):

```bash
npm test
```

Type-check only:

```bash
npx tsc --noEmit
```

CI:

This repository includes a GitHub Actions workflow at `.github/workflows/ci.yml` that runs the TypeScript type-check and the test suite on push and pull requests.

Notes

- TypeScript `strict` mode is enabled.
- All npm security vulnerabilities have been patched via `npm audit fix --force`. Project is on the latest stable versions of Next.js 16, React 18/19, and dependencies.
- If dev server reports a port/lock issue, first stop other Node processes and remove `.next/dev` before restarting (`npm run dev`).
