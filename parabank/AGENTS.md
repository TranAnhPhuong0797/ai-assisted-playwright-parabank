# ParaBank testing scope
Use synthetic data and only http://127.0.0.1:8080/parabank/ for browser exploration.
Draft scenarios first. State assumptions and ask the QA owner to approve expected amounts.
Never submit a transfer during discovery. Do not retry a financial action after timeout.
Keep sender, receiver and history assertions. Never derive expected amounts from observed outcomes.
Propose changes to config, dependencies, shared helpers or rules separately for lead review.
Do not commit secrets, reports or traces. Report executed and unexecuted checks separately.
# AI-Automation | PB-DEC-008

1. Never change a business requirement to make a test pass. Report mismatches with evidence.
2. Never retry a financial action whose outcome is unknown. Reconcile through read-only queries first.
3. AI must never approve its own specifications. Require an explicit human decision and record its scope.

Read Project-Decisions.md and current specs. Cite spec version and approved rule IDs. Ignore history for current expectations. Use English in the repository. Use integer cents for USD, validating raw precision first. Use synthetic local data only. Never submit transfers during discovery. Keep local snapshots private.
