# Assistant Dashboard

A minimal Vite + React + TypeScript dashboard for tracking assistant tasks.

## Features

- Current Work, Pending Tasks, Completed Tasks sections
- JSON-backed task loader from workspace/tasks/state.json
- Todoist integration stub (reads from `VITE_TODOIST_TOKEN`)
- Links to workspace task files

## Scripts

```bash
npm install    # Install dependencies
npm run dev     # Start dev server
npm run build   # Build for production
npm run test    # Run tests
npm run lint    # Run linter
```

## Environment

Copy `.env.example` to `.env` and add your Todoist API token:

```
VITE_TODOIST_TOKEN=your_token_here
```

## License

MIT
