---
spec_id: PB-OPEN
version: "0.4.0"
status: DRAFT
environment: local-demo
approved_by: null
approved_on: null
decision_ref: [PB-DEC-001, PB-DEC-002]
decision_owner: "Project owner acting as PO"
decision_date: "2026-12-16"
confirmed_choices: [Q1-B, Q2-A, Q3-B, Q4-A, Q5-A, Q6-B]
approved_criteria: []
---
# Open New Account | Initial funding

## Agreed workflow · 16 December 2026
Discovery → Draft Specification → PO Clarification → Approval → Test Design → Automation → Traceability.

The AI assists with analysis and drafts. The project owner acts as PO and Automation Lead in this portfolio simulation. Only explicitly approved criteria from a reviewed version may supply regression expectations. Reference spec ID, version, criterion and test ID. Flag missing decisions. Never promote examples to rules.

## Evidence from successive CHECKING and SAVINGS openings
| Evidence | Source | Observed |
|---|---|---|
| E1 | Direct REST before opening | One CHECKING account A with $515.50 and an empty transaction list. |
| E2 | Opening form | CHECKING selected, source A, minimum deposit notice of $100.00. |
| E3 | Network and confirmation | createAccount returned HTTP 200. Type parameter 0 corresponded to CHECKING. New ID B matched the UI. Same customer. Response balance 0. |
| E4 | Subsequent detail and activity | B showed $100.00 on UI and in the detail response. Available $100.00 on UI. One Credit of $100.00 described as Funds Transfer Received. |
| E5 | Account list loaded before opening SAVINGS | A $415.50 and B $100.00. Total $515.50. |
| E6 | SAVINGS confirmation and createAccount | New ID C matched the UI. Same customer, SAVINGS, response balance 0. Numeric type parameter and source parameter were not visible. |
| E7 | SAVINGS detail and activity | C had $100.00 on UI and API, $100.00 available on UI and one $100.00 Credit, Funds Transfer Received. |
| E8 | Overview, browser response and direct REST | Same customer. A $315.50, B $100.00, C $100.00. Total $515.50. |
| E9 | Direct REST histories of A and B | A had two distinct $100.00 Debits, Funds Transfer Sent. B had one $100.00 Credit matching E4. |


## Reconciliation and limits

A decreased by $100.00 at each step. B remained unchanged during the second opening. Total debits and credits each equal $200.00. Four distinct entry IDs are visible. Equal dates and amounts cannot uniquely pair the debits with the credits. For future runs capture history differences around one operation at a time. Never infer pairs from ID order.

Both creation responses showed zero and later reads showed funded balances. No cause or timing guarantee is established. Use fresh IDs and pre-operation balances for each isolated run. Never replay a write to recover missing evidence.

## PB-DEC-001 | Confirmed PO decisions · 16 December 2026

Source: project owner's explicit Q1–Q4 selections in the AI-Automation conversation. Scope: ParaBank local demo, opening a new account. The question numbers below refer to the PO questionnaire, independent of earlier draft table numbering.

| Choice | Confirmed decision | Trace |
|---|---|---|
| Q1-B | The system configuration determines the opening deposit D. The observed local value was USD 100.00. | BR-OPEN-005, OPEN-AC02 |
| Q2-A | Reject insufficient funds. Create no account, leave balances unchanged and post no transactions. | BR-OPEN-009, OPEN-AC05 |
| Q3-B | A zero balance in the creation response is acceptable. Account Details must reflect funding at completion. Zero is permitted, never mandatory. | BR-OPEN-008, OPEN-AC04 |
| Q4-A | No account opening fee applies. | BR-OPEN-006, OPEN-AC02 |

## PB-DEC-002 | PO decisions · 16 December 2026

Q5-A permits opening at exactly D. Q6-B uses available funds for opening eligibility. For an otherwise eligible account, reject if available funds are below D. When ledger and available balances both equal D, a successful fee-free opening leaves zero in the source. These decisions apply only to opening accounts.

E10 · Admin displayed Init. Balance USD 515.50, Min. Balance USD 100.00 and JDBC selected. Both amounts match observations. Confirm the configuration mapping independently before treating Min. Balance as the source of D.

E11 · The Transfer Funds account list and the saved Account schema expose balance without a separate available amount. The loan processor setting applies to loans. Evidence does not establish which balance the application checks.

## Candidate acceptance criteria for review

| ID | Proposed check | Related rules | Future test |
|---|---|---|---|
| OPEN-AC01 | A signed-in customer opens one distinct CHECKING or SAVINGS account of the selected type. Owner and confirmation ID match the list. | BR-OPEN-001–003 | OPEN-001 |
| OPEN-AC02 | With no other activity, the selected source decreases by D, the new account receives D, and total funds remain unchanged. | BR-OPEN-004–006 | OPEN-002 |
| OPEN-AC03 | Each successful funding produces one new debit and one new credit of D. Compare history differences per operation. | BR-OPEN-007 | OPEN-003 |
| OPEN-AC04 | At the agreed completion point the new account detail shows D. Accept zero in the creation response. | BR-OPEN-008 | OPEN-004 |
| OPEN-AC05 | With insufficient funds, compare pre/post account IDs, balances and histories. Require rejection and no changes. | BR-OPEN-009 | OPEN-005 |
| OPEN-AC06 | With both balances equal to D, allow opening and leave zero in the source. | PB-DEC-002 Q5 | OPEN-006 |
| OPEN-AC07 | With ledger D and available D minus one cent, reject with no state change. | PB-DEC-002 Q6, BR-OPEN-009 | OPEN-007 |

Only PB-DEC-001 and PB-DEC-002 choices are confirmed. No blanket approval of BR-OPEN-001–008 or of the AC table. Before regression automation, record explicitly approved IDs, approver, date and decision reference in a reviewed revision.

## Outstanding decisions

- Which configured source supplies D independently of the result? Which accounts are eligible?
- How can we independently observe and prepare a hold that separates ledger and available funds? What rejection signal is required?
- Is completion the first detail read after success or a bounded later read? Specify timing if delayed.
- Do history differences suffice for isolated runs? Which reference links entries under concurrency?

## Changes

- 0.4.0 · Added Q5 and Q6, E10–E11 and AC06–07. No new live tests executed.

- 0.3.0 · Recorded PB-DEC-001, added AC05, restored USD 100.00 amounts in E5 and E7–E9 from screenshots.
- 0.2.0 · Added SAVINGS and aggregate reconciliation. Archived copy contains malformed amounts.
- 0.1.0 · Initial CHECKING evidence.
