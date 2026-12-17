# ParaBank automation with Playwright and TypeScript

This banking demo shows how a QA team can turn business decisions into testable checks and review AI-generated work. It uses a disposable local ParaBank instance and fictional data. The first check runs entirely offline.

Application under test: [ParaBank](https://github.com/parasoft/parabank), developed by Parasoft and the ParaBank contributors. This independent testing project runs ParaBank separately. See the [third-party notices](THIRD_PARTY_NOTICES.md).

## Start here

Use Node.js 24. From the repository root in PowerShell run

```powershell
node .\reconcile.mjs test
```

Expect `Offline checks passed`. This exercises the reconciliation script with synthetic inputs. It requires no login, Docker container or AI account.

For the five Playwright checks, install dependencies and Chromium once. The installation requires network access.

```powershell
Set-Location .\parabank
npm.cmd ci
npx.cmd playwright install chromium
npm.cmd run typecheck
npm.cmd test
Set-Location ..
```

The scoped test script runs five synthetic checks under `parabank/checks/` using in-memory data and a synthetic HTML form. **Avoid unfiltered Playwright runs and `npm run test:bank` during discovery.** The integration suite can move funds. Follow [the Windows onboarding guide](ParaBank-Day1.md) for the local demo.

## Coverage and limitations

| Area | Status | Scope |
|---|---|---|
| Transfer Funds | Approved business rules | [PB-TRF 1.0.0](specs/Transfer-Funds-v1.0.0.spec.md), BR-TRF-001 through BR-TRF-008. Test examples remain subject to review. |
| Accounts and account opening | Draft | [PB-ACC 0.1.0](specs/ParaBank-Accounts.spec.md) and [PB-OPEN 0.4.0](specs/ParaBank-Open-New-Account-v0.4.0.spec.md) contain scenarios for PO review. |
| TC-TRF-001 | Historical manual pass, 2026-12-16 | A single one-cent transfer decreased checking by one cent, increased savings by one cent and preserved the total. The UI and reconciliation output agreed. This later observation supplements the earlier discovery notes. |
| Rejected account opening | Planned | Clarify the rejection signal and when to check final balances and history before implementing OPEN-005. |

The historical manual run exercised BR-TRF-002 at the valid minimum and BR-TRF-006 for that transfer. Duplicate submissions, rollback and rejection still need independent evidence.

The standalone [reconciliation script](reconcile.mjs) checks a successful one-cent transfer in its live comparison mode and saves snapshots locally. It reads ledger balances and transaction history. Confirm available funds separately. JSON number parsing can discard the original decimal precision. See [Reconciliation](Reconciliation.md) for the workflow and its limits.

## Working with AI

Read [project decisions](Project-Decisions.md), [root instructions](AGENTS.md) and [test instructions](parabank/AGENTS.md). Use current files in `specs/` to identify the applicable rule.

1. Ask the assistant to map one approved rule to inputs, expected balances and transaction history. Validate raw precision before converting USD to integer cents.
2. Have a human review the expectations. Report discrepancies without changing the requirement to match the application.
3. Keep discovery read-only. If a write has an uncertain outcome, reconcile through reads before taking further action. Never retry it blindly.

Use synthetic data only. Keep credentials, browser sessions, traces, MCP captures and reconciliation snapshots local. Inspect staged files before publishing. Keep the private handoff, archived drafts, original backup checksum list and local API export outside the public repository.

## Next milestones

Review OPEN-AC05 with the product owner, design rejection checks, then add automated review gates for pull requests. Current governance relies on instructions and human review.

## Branching strategy

- `main` is the default branch.
- `feature/*` branches hold new work.
- `fix/*` branches hold fixes.

## License

The [MIT License](LICENSE) applies only to original project contributions. ParaBank and other third-party software retain their respective licenses.
