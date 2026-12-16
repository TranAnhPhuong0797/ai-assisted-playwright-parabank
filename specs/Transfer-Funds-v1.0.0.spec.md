---
spec_id: PB-TRF
version: "1.0.0"
status: APPROVED
approval_scope: business_rules_only
environment: local-demo
decision_ref: [PB-DEC-005, PB-DEC-006]
decision_date: "2026-12-16"
decision_owner: "Project owner acting as PO"
confirmed_choices: [Q9-A, Q10-A, Q11-A, Q12-A, Q13-A, Q14-A, Q15-A, Q16-A]
approved_by: "Project owner acting as PO"
approved_on: "2026-12-16"
approved_criteria: [BR-TRF-001, BR-TRF-002, BR-TRF-003, BR-TRF-004, BR-TRF-005, BR-TRF-006, BR-TRF-007, BR-TRF-008]
---
# Internal USD transfers | PB-DEC-005

The PO confirmed these eight business decisions. Examples are proposed checks for review. No live transfer has been verified. Scope is the local demo with synthetic accounts and otherwise valid inputs. Separate runs must use separate pre-operation snapshots.

| Rule | Decision | Candidate check |
|---|---|---|
| BR-TRF-001 · Q9 | Reject identical source and destination account IDs without posting. | TRF-01 · Attempt USD 1.00 to self. Compare balances and history IDs. |
| BR-TRF-002 · Q10 | Minimum amount is USD 0.01. | TRF-02 · Reject -0.01 and 0.00. Accept 0.01 when funded. |
| BR-TRF-003 · Q11 | Reject input with more than two fractional digits. No silent rounding or truncation. | TRF-03 · Reject 10.999 and 10.000 at entry. Capture raw input before conversion. |
| BR-TRF-004 · Q12 | Allow the full available amount. | TRF-04 · With ledger and available both 100.00, transfer 100.00 and expect zero remaining. |
| BR-TRF-005 · Q13 | Reject amounts above available funds without changing balances or posting transactions. | TRF-05 · With ledger 100.00 and available 80.00, reject 80.01. Requires a verified hold fixture. |
| BR-TRF-006 · Q14 | No internal transfer fee. | TRF-06 · For amount M, source decreases by M, destination increases by M, and combined balance remains unchanged. |
| BR-TRF-007 · Q15 | A double-click on one instruction must not duplicate its financial effect. | TRF-07 · Count new entries and check both deltas for one successful intent. Separate intentional instructions may have identical inputs. |
| BR-TRF-008 · Q16 | If credit fails after debit, roll back the transfer. | TRF-08 · In a controlled fixture prove that the credit step failed and verify no committed partial posting remains. A client timeout alone is inconclusive. |

## Evidence and gaps

The blank UI selected the same account twice. The list returned HTTP 200. No submission outcome was captured. The bundled OpenAPI POST /transfer lists fromAccountId, toAccountId and amount as required query parameters. It describes a default string response. The Account schema exposes balance only. Neither a distinct available amount nor an idempotency key is documented there. No assumptions about backend validation, status codes, processing time or transaction references.

## Review before automation

Identify the authority for available funds and a hold fixture. Agree on rejection signals, duplicate instruction identity and duration, rollback audit records and the final observation point. Record business history separately from technical logs. Never retry an ambiguous write. Reconcile first.

Example with equal ledger and available balances, no concurrent activity and one successful 0.01 transfer from B to C. A stays at 315.50, B moves from 100.00 to 99.99 and C from 100.00 to 100.01. Total remains 515.50. Use integer cents after validating input precision. Compare new history entries by set difference. Do not hardcode sample IDs or infer pairing from ID sequence.
