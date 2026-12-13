---
name: coding-goal-guardrails
description: Establish guardrails when starting or explicitly resuming a multi-step managed coding goal or confirmed Persistent coding task. Also use for a direct coding guardrails request. Skip routine continuation, checkpoints, and reporting.
---

# Coding Goal Guardrails

Apply once at setup or explicit resumption after an interruption. A direct guardrails request can stand alone without either mode.

1. Confirm the objective, constraints, done condition, validation, and stop condition. The parent owns scope, authorization, and final acceptance. Resolve only ambiguity that affects safe execution or verification.
2. Check the host context. A managed goal has a runtime record. Persistent mode can run without one. Command spelling (`/goal` or `/persistent`), task length and missing tools cannot establish the mode. Never create a record, change modes, or infer lifecycle state to apply guardrails.
3. Read project instructions, relevant manifests, and Git status before edits. Preserve existing user changes. Apply the [Git policy](references/git-handling-policy.md) before branching, switching, staging, or committing. Honor existing authorization for the exact action and known changes. Resolve uncertain ownership or effects first.
4. Keep a compact [ledger](references/goal-ledger-template.md) of progress, evidence, decisions, and remaining work. On resume, reconcile it with the current request and workspace. Keep it inline unless persistence is useful and writes are authorized. For managed files follow [workspace storage](../../references/workspace-storage.md) with the absolute `workspace_root` and a fresh task-session ID.
5. Select focused workflows by requested outcome. Consult [overlap guidance](references/anti-overlap.md) when unclear and [agent routing](references/subagent-routing.md) before permitted delegation or fresh review. Use `$report-coding-goal-progress` only for a requested report. A checkpoint alone triggers neither reporting nor delegation.
6. Use the [handoff](references/handoff-template.md) to summarize the accepted result, checks, Git state, and remaining risks. Claim completion only when the done condition is met. Follow the host lifecycle for managed goals. For Persistent work describe progress or the concrete obstacle without assigning a goal status.
