# Frontend development

## Setup and run

From the repository root:

```powershell
cd frontend
npm install
npm run dev
```

Vite serves the app at `http://localhost:5173` by default. The API client currently targets `http://127.0.0.1:8000`, so start the backend separately; see the [backend guide](../../backend/docs/development.md).

## Project scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Run TypeScript project checks and create a production build. |
| `npm run lint` | Run ESLint. |
| `npm run preview` | Preview the production build locally. |
| `npm run format` | Format frontend files with Prettier. |
| `npm run format:check` | Check formatting without writing changes. |

## Source layout

The source tree has page-level components in `src/pages`, reusable UI in `src/components`, API calls in `src/services`, and shared TypeScript definitions in `src/types`. Global styles and design tokens are in `src/index.css`; application and responsive styles are in `src/App.css`.

The [frontend architecture](architecture.md) documents the current page flow and API usage.
