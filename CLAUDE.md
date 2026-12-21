@AGENTS.md

# Explain My Number: house rules

A portfolio prototype: AI agents that explain why a KPI changed, with evidence. The full plan is
`../IMPLEMENTATION_PLAN.md`. Build one phase at a time, in order.

## Non-negotiable rules

1. **Fictional data only.** Aurora Consumer Goods is invented. Never add real company, client or personal data.
2. **The agent database role is read-only.** Agents query only through `agent_ro` and `lib/tools/sql`. Never give an agent a write connection.
3. **Every claim needs an evidence ID.** Agent outputs cite `Q*` (queries) or `D*` (documents). The Narrator never states a number that isn't in the evidence.
4. **The answer key is sealed.** Nothing in `app/`, `lib/`, `components/` or `data/` may read `data-pipeline/truth/`. Only `eval/score.ts` may. ESLint and `tests/house-rules.test.ts` enforce this.
5. **LLM calls only through `lib/llm/gateway.ts`.** Never import a provider SDK anywhere else. Model IDs come from env vars.
6. **All maths in code.** Calculations live in `lib/tools/analysis`, never in prompts.
7. **Secrets:** keys live only in `.env.local` (git-ignored) and Vercel env vars. Never commit them, print them or put them in code.

## Commands

- App: `npm run dev`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`
- Pipeline: `cd data-pipeline && uv run pytest`

## Conventions

- TypeScript strict, zod schemas for every tool input and agent output.
- Tests before LLMs: guardrails and calculators are tested with no LLM involved.
- Next.js here is a newer version than most training data: read `node_modules/next/dist/docs/` before using an unfamiliar API.
