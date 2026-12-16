# AI-Automation | Project decisions

Confirmed by the project owner on 16 December 2026.

- PB-DEC-003 · Q7-C. AI assists business analysts with clarification, manual testers with exploration, automation engineers with implementation and automation leads with review. Human owners retain approval. This scope grants no new write permissions.
- PB-DEC-004 · Q8-A. Use English for all repository documentation, prompts, code, tests and reports. Vietnamese is welcome in conversation.
- PB-DEC-001 and PB-DEC-002 are recorded in PB-OPEN 0.4.0. Review individual criteria before generating regression expectations.

- PB-DEC-005 · 16 December 2026 · Q9–Q16 all A. See specs/Transfer-Funds-v1.0.0.spec.md v1.0.0.

## Transfer Funds discovery

The empty form displayed the same source and destination. The accounts request returned HTTP 200 with two checking accounts and one savings account. No transfer was observed. PO decisions are recorded in PB-DEC-005. Application behavior remains unverified. Do not apply opening rules to transfers.

## Approval record | 16 December 2026

The project owner explicitly agreed to the following three items.
- PB-DEC-006 approves BR-TRF-001 through BR-TRF-008 in PB-TRF 1.0.0. The candidate test examples remain reviewable. No approval of PB-OPEN or PB-ACC is implied.
- PB-DEC-007 adopts integer cents for USD calculations and assertions. Validate raw precision before conversion.
- PB-DEC-008 adopts the three AI rules in AGENTS.md. Enforcement is currently by instruction and human review.

## Public repository decisions

The Automation Lead and Product Owner approved the following publication decisions.

| Choice | Approved decision |
|---|---|
| Q17-A | The repository name is `ai-assisted-playwright-parabank`. |
| Q18-A | Apply the MIT License to original project materials. |
| Q19-B | Use `main` as the default branch, `feature/*` for new work and `fix/*` for fixes. |
| Q20-C | Publish reviewed source code, current specifications, AI governance, onboarding documentation, test strategy and decision records. |

## Public repository decisions

The Automation Lead and Product Owner approved the following publication decisions.

| Choice | Approved decision |
|---|---|
| Q17-A | The repository name is `ai-assisted-playwright-parabank`. |
| Q18-A | Apply the MIT License to original project materials. |
| Q19-B | Use `main` as the default branch, `feature/*` for new work and `fix/*` for fixes. |
| Q20-C | Publish reviewed source code, current specifications, AI governance, onboarding documentation, test strategy and decision records. |
