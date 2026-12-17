# ParaBank | Sprint 00
Playwright + TypeScript feasibility demo. Only use a disposable local bank with fictional data.
No AI account or API key is required for execution.

Application under test: [ParaBank](https://github.com/parasoft/parabank), developed by Parasoft and the ParaBank contributors. This independent testing project runs ParaBank separately. See the [third-party notices](../THIRD_PARTY_NOTICES.md).

## Windows PowerShell
Install Node.js 24 and Docker Desktop with Linux containers. From this folder:

    npm ci
    npx playwright install chromium
    npm run typecheck
    npm test

PB-01 to PB-05 exercise money checks and a synthetic HTML form. They do not test ParaBank.

## Local integration
Start an isolated instance on an unused port 8080:

    docker run -d --name pb-sprint00 -p 127.0.0.1:8080:8080 parasoft/parabank
    docker inspect pb-sprint00 --format '{{.Image}}'

Record the image ID and pin the registry digest before benchmarking. Wait for
http://127.0.0.1:8080/parabank/ to open. If the container was stopped, use docker start pb-sprint00.

1. Register a fictional customer. Use Open New Account to create a second account.
2. Check the first account under Transfer Funds has at least $10.01. Use two accounts with no other activity.
3. Log out. Run the following in the same PowerShell session.

    $env:PB_USER = Read-Host 'Local demo username'
    $env:PB_PASSWORD = Read-Host 'Local demo password'
    npm run test:bank
    npm run report

PB-10 checks the login page. PB-11 moves $10.01 once per run between the first two accounts.
It reads REST balances and histories before and after. The assumed contract is a fee-free
transfer with a positive amount on each history row, one Debit and one Credit.
Verify these assumptions and selectors against the installed version. After a timeout,
inspect history before rerunning. The report is replaced on each run.

    Remove-Item Env:PB_USER, Env:PB_PASSWORD
    docker stop pb-sprint00

## Customer demo
Manual QA asks Codex to explore the local UI and draft a test plan. The reviewer confirms
the rules before code generation. Show PB-03 and PB-04 as examples of seeded errors.
Compare authoring plus review time per accepted scenario. Keep one worker until each
test has its own accounts. No CI enforcement or live AI integration is included yet.

The [MIT License](../LICENSE) applies only to original project contributions. ParaBank and other third-party software retain their respective licenses.
