# Kanban Project Manager

Single-board kanban MVP built with Next.js. See [AGENTS.md](AGENTS.md) for full requirements.

## Quick start

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The board loads with sample data. Changes are in-memory only and reset on refresh.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end tests (Playwright) |

## Scope

- One board, five renameable columns
- Cards with title and details
- Add, delete, and drag cards between columns
- No persistence, auth, search, or archive

## Contributing

See the original course README notes on contributing `AGENTS.md` changes via `community_contributions/`.
