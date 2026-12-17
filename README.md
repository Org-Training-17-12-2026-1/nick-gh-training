# GH-200 labs

Hands-on labs for the GitHub Actions exam. Each workflow maps to an exam domain.

| File | Domain | Practises |
|---|---|---|
| `01-triggers-matrix.yml` | Author workflows | dispatch inputs, schedule, matrix include/exclude, fail-fast, outputs, step summary, cache, artifacts |
| `02-reusable-callee.yml`, `02-reusable-caller.yml` | Author / consume | `workflow_call` inputs, secrets, outputs |
| `03-service-container.yml` | Author workflows | `services:`, health checks, ports |
| `04-security.yml` | Secure automation | `permissions`, script injection, environments, OIDC permission, SHA pinning |
| `05-custom-actions.yml` | Author actions | composite, JavaScript and Docker actions in `actions/` |

Run any workflow from Actions -> Run workflow (all have `workflow_dispatch`).

Exercises to do by hand after the first run:
1. Re-run one failed matrix job only.
2. Add an environment `prod` with a required reviewer, then run `04-security`.
3. Add org and repo secrets/variables with the same name; see which wins.
4. Disable a workflow, then delete its run history. Compare to deleting the file.
5. Pin `actions/checkout` to a full commit SHA.

## Course module labs
- `06-first-workflow.yml`: module 02, runs on every push and prints repo details.
- `07-pr-filters-concurrency.yml`: module 03, PR filters, schedule, concurrency cancel, timeout.
- `.github/dependabot.yml` and `08-codeql.yml`: module 07.
