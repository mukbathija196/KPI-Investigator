# Decision log

Product and technical decisions, with the reasoning. Newest entries go at the bottom of each section.

## D1. Changes from the hackathon blueprint (Phase 0)

The original blueprint assumed a paid stack (Claude API, Azure, SAP HANA). This prototype must cost
$0, so each paid choice was swapped for a free one, keeping the product idea and the trust design.

| Blueprint choice | Prototype choice | Why (product reasoning) |
|---|---|---|
| Claude Opus/Sonnet/Haiku via API | Free-tier LLMs (Mistral, Gemini, Groq) behind a gateway | Zero budget. The gateway also makes the product provider-agnostic, which is a selling point for enterprises. |
| Free-roaming multi-agent loop (Lead plus 6 subagents) | **Governed** multi-agent system: the Lead Analyst still routes and delegates, but it chooses from a fixed action menu, and code enforces budgets and when a conclusion is allowed. Tracing, bisection and maths are code steps that build a case file first. | Free models are weaker at long open-ended loops, and they have rate limits. Giving the Lead autonomy *where judgement matters* (which suspect next, when to verify, when to stop) and keeping it *out* where correctness and cost matter makes runs cheaper and more reliable. This follows the blueprint's own principle that "Claude reasons; tools calculate". |
| DuckDB locally, HANA Cloud for the demo | Neon Postgres (free, hosted) | Vercel needs a hosted database. Postgres read-only roles let you demonstrate a real security control. |
| 5 MCP servers on Azure Container Apps | One typed **tool registry** inside the app, plus an optional `/api/mcp` endpoint | It's the same governed-tool idea without extra infrastructure. The MCP endpoint is a stretch goal. |
| Agent SDK hooks | A tool **middleware** with `beforeTool` (validate, budget) and `afterTool` (audit log) | It's the same concept, implemented in your own code. |
| Streamlit UI | Next.js + Tailwind + shadcn/ui + React Flow + Recharts | It deploys natively on Vercel and looks like a product, not a notebook. |
| Contextual embeddings + BM25 | BM25 only (MiniSearch), built when the app builds | With about 45 documents, embeddings add cost and complexity for little gain. You can add them later if your Q&A eval shows the need. |
| 30 cases × 4 ablations, run nightly in CI | 3 synthetic "worlds" × 10 scenarios = 30 cases. Ablation run once, locally, overnight. | Free-tier daily request caps. Results are committed as JSON and shown on a Results page. |
| Live demo only | **Replay by default, Run live on demand** | Portfolio visitors arrive at random times, and quota or cold starts must never break the first impression. |

## D2. Project setup (Phase 0)

| Decision | Why |
|---|---|
| Monorepo: Next.js app plus a Python `data-pipeline/` folder | Python's sqlglot is the best SQL lineage parser; the app itself stays TypeScript for Vercel. |
| npm instead of pnpm | Already installed; one less tool to set up. No functional difference for this project. |
| Answer key sealed by an ESLint rule *and* a unit test | Keeps the evaluation honest: the agents can't accidentally read the truth. |
| Separate Neon `dev` branch for development and tests | Experiments can never break the public demo. |

## Template for new entries

| Date | Decision | Options considered | Why | Evidence / result |
|---|---|---|---|---|
