# Explain My Number

AI agents that find out **why** a business number changed, and prove it: a real business change, or
broken data?

> Work in progress: a portfolio prototype built on free tiers (Vercel, Neon, free LLM APIs).
> All company names, data and documents are fictional.

- Product: [docs/PRD.md](docs/PRD.md)
- Decisions: [docs/DECISION_LOG.md](docs/DECISION_LOG.md)
- Build plan: `IMPLEMENTATION_PLAN.md` (in the parent folder)

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in keys
npm run dev
```

Tests: `npm test` (app) and `cd data-pipeline && uv run pytest` (pipeline).
