# ParaBank | First day on a new Windows device

Goal: within one eight-hour working day, explain a confirmed PO decision, bring up an isolated demo and run the offline checks. Record blockers separately. Start with a clean checkout or extracted public source archive. No prior chat required.

## 0–30 min | Restore and orient

Open the folder containing `README.md` and `reconcile.mjs` in VS Code and start a PowerShell terminal there. If Node.js is already available, run the following command now. Otherwise, return to it after installing Node.js.

```powershell
node .\reconcile.mjs test
```

Expect `Offline checks passed`. Keep any private backup and its original checksum manifest separate from this checkout.

Read parabank/AGENTS.md, specs/ParaBank-Open-New-Account-v0.4.0.spec.md and specs/ParaBank-Accounts.spec.md. Read Project-Decisions.md. PB-DEC-001 and PB-DEC-002 contain the confirmed choices. Read specs/Transfer-Funds-v1.0.0.spec.md for PB-DEC-005. PB-TRF 1.0.0 approves BR-TRF-001 through BR-TRF-008. PB-OPEN 0.4.0 and PB-ACC 0.1.0 remain drafts. Read root AGENTS.md and PB-DEC-006 through PB-DEC-008. Use current specifications for regression expectations. If the local demo exposes an OpenAPI link on its Admin Page, use it to review the API contract. The starter README and sample tests are implementation examples only.

## 30–120 min | Tools and access

Use a Windows x64 device with virtualization enabled. Arrange installer permissions and network access to Docker Hub, npm and Playwright downloads. Install Git, VS Code, Node.js 24 LTS (project target), WSL 2 and Docker Desktop with the WSL 2 backend. Use the team-approved AI account. No shared credentials or paid API key is needed for this exercise.

```powershell
git --version
code --version
node --version
npm.cmd --version
wsl --status
wsl --version
docker version
docker compose version
```

If WSL is missing, run `wsl --install --no-distribution` in elevated PowerShell, restart if requested, then run `wsl --update` and `wsl --set-default-version 2`. Start Docker Desktop. Reopen regular PowerShell after installation. Check both Docker Client and Server. If unavailable, inspect Docker Desktop and Task Manager > Performance > CPU > Virtualization. Escalate permissions or device policy issues to IT.

## Hours 2–3 | Local application

```powershell
docker ps -a --filter name=pb-sprint00
Get-NetTCPConnection -LocalPort 8080 -State Listen -ErrorAction SilentlyContinue
```

Reuse a known running demo. For a known stopped demo use `docker start pb-sprint00`. If another service owns port 8080, ask the lead before changing the port or stopping anything. Only on a fresh device with a free port run the next two commands. The image tag is mutable. Confirm the digest with the lead before comparing results.

```powershell
docker pull parasoft/parabank:latest
docker run -d --name pb-sprint00 -p 127.0.0.1:8080:8080 parasoft/parabank:latest
```

```powershell
docker image inspect parasoft/parabank:latest --format '{{json .RepoDigests}}'
docker logs --tail 30 pb-sprint00
(Invoke-WebRequest -UseBasicParsing 'http://127.0.0.1:8080/parabank/index.htm').StatusCode
```

Expect HTTP 200 and Customer Login in the browser. Wait for Tomcat startup if necessary. Record the digest because latest may change. Verify the running image with `docker inspect pb-sprint00 --format '{{.Image}}'`. Never reset a shared database. A new instance has its own data. The public source distribution excludes Docker state, user accounts and sessions.

## Hours 3–5 | Playwright starter

From the repository root, run the following in order.

```powershell
Set-Location .\parabank
npm.cmd ci
npx.cmd playwright install chromium
npm.cmd run typecheck
npm.cmd test
Set-Location ..
```

Expect a clean typecheck and five passing offline checks. These use synthetic data. Avoid unfiltered Playwright runs and npm run test:bank because the bank suite can move funds. If installation fails, record the first error, registry access and Node version. Keep the lockfile unchanged. If Chromium is missing, retry the browser install and check for an invalid CHROMIUM_PATH.

## Hours 5–6 | Read-only exploration

Manual QA: open the local login page and inspect Register without submitting. If the local OpenAPI page is available, locate the customer accounts GET operation there. The example below uses the direct REST route. Automation QA: also inspect `parabank/checks/offline.spec.ts` and explain its scope. If a synthetic customer already exists, use its own ID only.

```powershell
$customerId = Read-Host 'Existing local synthetic customer ID'
if ($customerId -match '^[0-9]+$') { Invoke-RestMethod -Uri "http://127.0.0.1:8080/parabank/services/bank/customers/$customerId/accounts" -Headers @{Accept='application/json'} | Format-Table id,type,balance }
```

Skip this optional call if no fixture exists. Browser requests may use services_proxy/bank. Record the actual path. Never copy session headers.

## Hours 6–7 | AI handoff

Open the repository root in the approved local AI client. If using chat, share only the public guide, both `AGENTS.md` files, `Project-Decisions.md` and the three current specifications. A remote chat may lack localhost access. Use the following prompt.

> Read ParaBank-Day1.md, parabank/AGENTS.md and current specs/. Read Project-Decisions.md. Summarize PB-DEC-001 through PB-DEC-008 and cite the version. Separate observations, confirmed decisions and unapproved criteria. Suggest boundary cases for insufficient funds and list missing decisions. Check the offline commands if local access permits. Report executed, skipped and blocked checks separately. Do not change files, submit financial actions, invent test data, approve rules or expose secrets. If documents conflict, flag the exact sections for the lead.

## Hours 7–8 | Hand off to the lead

- [ ] Record device, Node version, image digest, HTTP status and visible page.
- [ ] Report typecheck and offline results with counts. Mark missing runs explicitly.
- [ ] Explain why a zero creation balance is allowed and identify one unresolved decision.
- [ ] Submit one draft scenario with spec ID, version and candidate AC. No regression approval implied.
- [ ] Send the lead a sanitized blocker report after 20 minutes stuck, including the command, first error and attempted fix. Continue independent reading.

## Backup routine for the lead

Keep the original ZIP on a second protected device or private storage. After each decision, version the Markdown, review changes, archive superseded copies and regenerate checksums. Verify each private backup in an empty folder. For the original backup, run the following in the fresh extraction with the original `SHA256SUMS.txt` before editing any files.

```powershell
Get-Content .\SHA256SUMS.txt | ForEach-Object {
    $hash, $file = $_ -split '  ', 2
    if (!(Test-Path -LiteralPath $file) -or (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash -ne $hash) {
        throw "Checksum verification failed for $file"
    }
}
```

Use a reviewed private Git repository for ongoing work when available. Exclude credentials, browser state, traces, screenshots and personal data. Keep the backup bundle private.
