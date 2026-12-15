---
name: repository-implementation
description: Use for a bounded repository edit, including accepted-plan execution, its embedded self-review, or remediation after review or suite assessment; not for the preceding analysis, concrete-failure debugging, or repository-wide docs reconciliation.
---

# Repository Implementation

Inspect `git status`, project instructions, manifests, relevant source, APIs and tests before editing. Identify the smallest file set and behavior boundary that meet the request. Read [task scope](../../references/task-scope.md) only if discovery leaves the target or permissions unclear or new evidence changes the boundary.

## Start from the authorized work

- Execute an accepted plan directly. When a requested change or refactor plan precedes authorized execution, proceed in the same turn once the plan is established. Save a plan file only on request.
- When a general or phased review identifies issues or a test-suite health assessment establishes actionable findings, start the authorized bounded remediation stage as soon as findings are established. Continue in the same turn without repeating the review or asking for approval already granted. Route unresolved failures to `$repository-debugging` for diagnosis.
- When a verification plan recommends test changes, implement only authorized coverage, in the same turn if already approved. Verification planning does not own the edits. `$verification-planning` is a separate, non-automatic skill for a requested verification plan.
- Handle bounded documentation edits here. Repository-wide documentation reconciliation remains with its specialist. Use codebase exploration only for a separately requested map or trace. Supporting investigation does not expand the requested outcome.

## Implement and verify

1. Map the outcome to observable acceptance checks. Follow existing conventions, required methods and the accepted sequence. Preserve unrelated changes and public contracts. Avoid incidental renames and formatting.
2. For planned work, preserve the agreed milestones. Review, validation, and phase-closure steps already specified by that plan remain internal self-review. Do not treat completion of those checkpoints as completion of the requested plan. Respect explicit stop points and continue through remaining authorized work.
3. Run the checks required by the task and repository. Use additional checks only for material gaps. Add or update tests when existing coverage misses a meaningful regression risk. For frontend work, check runtime layout and interaction when practical.

## Recover within scope

- If a check or acceptance target fails, distinguish setup problems from defects. Revise unsupported assumptions, fix confirmed issues within scope and recheck. A missed target does not authorize unrelated work.
- If a required check cannot run, explain why and what remains unverified. Try another authorized method when it can add evidence and state its limits. DOM tests alone cannot establish browser interaction.
- Pause only dependent work. Complete and verify independent items. Obtain agreement before dropping a requirement or materially changing the deliverable.

Report changes by path separately from acceptance results. Include commands, remaining risks, blocked work and the exact access, evidence or decision needed to proceed.

## Optional Delegation

Use a bundled agent only when the user requests delegation or a cleanly bounded slice has a material benefit by reducing parent context, enabling useful parallel work, or adding independent review. Otherwise complete the workflow in the parent.

Use `faye_coding_assistant` only for a bounded implementation slice with explicit write authority. If it is unavailable, implement directly in the parent without substituting an unrelated agent.
