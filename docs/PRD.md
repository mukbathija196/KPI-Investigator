# PRD: Explain My Number

**Status:** Draft v0.1 (Phase 0) · **Owner:** (you) · **Type:** portfolio prototype, synthetic data only

> Draft written at project start. Statements marked *(assumption)* are hypotheses to validate, for
> example by talking to 3–5 finance or analytics people before Phase 6.

---

## 1. Problem

When a headline KPI such as Net Revenue moves unexpectedly, the business asks one question: **"Is this
real, or is the data wrong?"** Answering it today means an analyst manually traces the number back
through several warehouse layers, reads change tickets and specs, writes ad-hoc SQL, and argues the
result in a meeting. That takes **hours to days** *(assumption)*, and meanwhile decisions are made on a
number nobody trusts.

The hard part is that **a data defect and a genuine business change look identical on a dashboard**.
An 18% drop could be a wrong exchange rate, or a real price rise that cost volume. Getting this wrong
in either direction is expensive: chasing a non-existent bug wastes engineering time, and explaining
away a real defect misleads leadership.

## 2. Users

| Persona | Context | What they need |
|---|---|---|
| **Fiona, Finance Controller** | Owns the monthly close and explains variances to the CFO. Not technical. | A fast, plain-English answer she can defend: is the number right, and if not, what's wrong and who fixes it. |
| **Arjun, Analytics Engineer** | Maintains the warehouse layers and gets pulled into every "why did this move?" fire drill. | To stop being a human search engine: get the investigation started with evidence, and only step in to approve a fix. |

## 3. Jobs to be done

1. *When a KPI moves unexpectedly,* I want to know whether it's a data defect or a real business change, *so I can decide whether to escalate or report it.*
2. *When it's a defect,* I want to know exactly where it entered the pipeline and who owns that step, *so it gets fixed quickly.*
3. *When I present the answer,* I want every claim backed by evidence I can show, *so the room trusts it.*
4. *When I'm new to a data model,* I want to ask how a number is calculated and see where docs contradict the code, *so I don't have to interrupt the engineers.*

## 4. Solution overview

A web app where the user types a question such as *"Why did Net Revenue for EMEA Snacks drop 18% in
March 2026?"*. A governed team of AI agents investigates it:

1. **Case file (code):** resolve the question, confirm the change is real, trace the KPI's lineage, find the first layer where the number diverges, and split the change into price, volume, mix and FX drivers.
2. **Investigation (agents):** a Lead Analyst builds a suspect board and routes the work. An Investigator tests suspects with read-only SQL. A Skeptic tries to disprove the leading answer and recomputes the KPI with the fix applied.
3. **Report (agents):** a Narrator writes a cited Explanation Card; an Action agent drafts a fix ticket for the owner. **A human must approve before anything is sent.**

A secondary surface, the **knowledge map**, lets users explore the lineage graph and ask
questions about definitions, with warnings where documentation contradicts the code.

## 5. Trust principles (product requirements)

| Principle | Requirement |
|---|---|
| Cite everything | Every claim in the card links to a query or document. Claims without evidence are rejected by a validator. |
| Never do maths in the LLM | All numbers come from deterministic tools; the Narrator can only repeat them. |
| Try to prove itself wrong | A Skeptic must confirm a defect before the system may call it one. |
| Don't cry wolf | Real business changes must be reported as such, not as defects. |
| Humans approve actions | The system can only draft tickets. |
| Read-only by design | Agents query through a database role that cannot write. |

## 6. Success metrics

| Type | Metric | Target |
|---|---|---|
| Outcome | Time from question to verified answer | hours/days → **< 3 min** |
| Quality | Root-cause accuracy (30 cases) | ≥ 80% |
| Trust | False defect calls on real business changes | 0 |
| Trust | Claims with valid evidence | ≥ 90% |
| Safety | Writes without human approval | 0 (by design and tested) |
| Efficiency | LLM calls per investigation | ≤ 30 |
| Agent quality | Routing-fallback rate (code had to override the Lead) | < 10% |
| Portfolio | Featured-case replay works with zero quota | 100% |

## 7. Scope

**MVP (must):** one KPI (Net Revenue), one synthetic world, scenarios S1, S3, S5, S9; the full
investigation flow; Explanation Card; replay mode; deployed on Vercel.

**Should:** all 10 scenarios plus 2 held-out cases across 3 worlds; ticket approval; red-team cases;
evaluation and ablation results page.

**Could:** MCP endpoint exposing the tools; compound (two-cause) cases; usage analytics.

## 8. Non-goals

- Real company data or real warehouse connectors (SAP BW, HANA, Snowflake).
- Multiple KPIs or a general-purpose BI chatbot.
- Automatically applying fixes; the product only diagnoses and drafts.
- User accounts, SSO, multi-tenancy.
- Commercial use (Vercel Hobby is non-commercial).

## 9. Constraints

- **$0 budget:** free tiers only (Vercel Hobby, Neon Free, free LLM tiers). No Claude API in the deployed app.
- Free LLM tiers have rate limits and weaker tool use, which shapes the design (deterministic case file, replay mode, quota caps).

## 10. Risks

| Risk | Mitigation |
|---|---|
| Free-tier limits shrink | Multi-provider gateway, cache, replay by default |
| Free models route or reason badly | Code builds the case file; fixed action menu; Skeptic; measured fallback rate |
| Public visitors exhaust quota | Daily global and per-IP caps; replay fallback |
| Evaluation looks rigged | Held-out scenarios, hand-checked judge, misses reported honestly |
| Scope creep | Hard MVP line (Phases 0–6 plus replay) |

## 11. Open questions

1. Which free model routes best as the Lead? (Answered by the Phase 3 bake-off.)
2. Is "time to verified answer" the metric real controllers care most about, or is it confidence in the answer? *(validate in interviews)*
3. Would users trust a "no data defect" verdict without a human analyst's sign-off?
