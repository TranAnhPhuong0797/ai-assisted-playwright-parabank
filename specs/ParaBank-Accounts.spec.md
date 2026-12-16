---
spec_id: PB-ACC
version: "0.1.0"
status: DRAFT
environment: local-demo
approved_by: null
approved_on: null
decision_ref: null
approved_criteria: []
---
# ParaBank | Registration and account overview

**PO review draft · 16 December 2026**<br>
A new customer wants to confirm registration and see the accounts available for use. This revision authorizes no business assertions. Account opening and transfers have separate discovery steps.

## Evidence from one local run

| ID | Source | Observation | Limits |
|---|---|---|---|
| E1 | Registration form | Eleven inputs including phone, SSN and password confirmation | Required fields and validation rules are unknown. |
| E2 | Registration result | Success message reports that the customer is logged in. Account Services appears. | One successful submission. |
| E3 | Accounts Overview | One account row. Balance, Available Amount and Total each show $515.50. A note mentions holds. | One snapshot cannot establish a default amount or a hold policy. |
| E4 | Network, accounts XHR | GET /parabank/services_proxy/bank/customers/{customerId}/accounts returned HTTP 200 and a JSON array with one CHECKING account. Its id and balance matched the row. | Direct /services/bank behavior and persistence are unverified. |

Keep raw screenshots private. Use runtime aliases for customer and account identifiers. No credentials, session tokens or raw network exports belong here.

## Proposed acceptance criteria for PO review

| Criterion | Given / When | Proposed observable outcome | Evidence | Test ID | Decision |
|---|---|---|---|---|---|
| REG-AC01 | A new customer submits a valid registration | A success notice appears and the customer can open Accounts Overview without a second login. | E2 | REG-001 | Q1 |
| ACC-AC01 | A registered customer opens Accounts Overview with eligible accounts | Each eligible account appears once, with the correct account identifier and balance for the same point in time. | E3–E4 | ACC-001 | Q2 |
| ACC-AC02 | Two eligible accounts in the same currency have settled balances and no concurrent activity | Total equals the sum of their balances, computed in minor units. | E3, single row only | ACC-002 | Q3 |
| ACC-AC03 | An account has no pending deposits, holds or other restrictions | Available Amount equals Balance under those conditions. | E3, hold status unknown | ACC-003 | Q4 |

## Decision log

| ID | Question for the product owner | Decision | Source and date |
|---|---|---|---|
| Q1 | Should every successful registration sign the customer in immediately? | OPEN | — |
| Q2 | Which account types appear? Does registration create an account? If so, how are the type and opening balance configured? | OPEN | — |
| Q3 | Which balances contribute to Total? How should loans and negative balances be handled? | OPEN | — |
| Q4 | What is the formula and authoritative data source for Available Amount with and without holds? | OPEN | — |

## Next discovery run

1. Capture the existing account type, balance and transaction IDs before opening another account.
2. Inspect Open New Account. Record the minimum funding notice, offered types and source options. If the source cannot cover the displayed requirement, pause.
3. On the isolated demo only, open one SAVINGS account if offered. Submit once. Record the new ID as a runtime alias.
4. Compare both balances, their sum, available amounts and new history entries. Record deltas without assuming fees. If a response times out, inspect state before resubmitting.
5. Save sanitized observations separately. Draft opening rules for review before testing a transfer.

## Approval and change control

The PO records decisions against a specific revision. QA maps each resolved decision to criteria. A human maintainer records version, approver, date, decision reference and explicit approved IDs in the header. Publish the reviewed revision as APPROVED through a reviewed pull request. Leave unresolved criteria outside the allowlist. Start later changes in a new draft and retain the approved revision in Git. Re-review affected tests before replacing the baseline.

## Suggested instruction for the repository AGENTS.md

Read the current approved PB-ACC revision from the reviewed branch. Use only criteria explicitly in approved_criteria with resolved decisions and complete approval metadata. Cite spec ID, version, criterion ID and test ID for each assertion. Treat screenshots, API examples, application code and observed responses as discovery evidence. Use the OpenAPI contract for transport and schema only. If approval is missing, a decision is open, or sources conflict, report BLOCKED with the question ID for that assertion. Continue independent work. Never approve a rule, infer a default from one run, or weaken an assertion to match a failure.

Example for this draft — ACC-003 is BLOCKED by Q4. Record the matching amounts as an observation only.
