---
name: report-coding-goal-progress
description: Report requested milestones, status, or completion for a managed coding goal or a confirmed multi-step Persistent coding task. Exclude automatic checkpoints, plan briefings, and general project status.
---

# Report Coding Goal Progress

Use only on request. The parent owns acceptance and lifecycle decisions. Never start a goal or change modes to produce a report.

## Identify the work

- **Managed goal** — Read `get_goal` or the host equivalent for the same active or blocked coding goal. For a just-completed goal, use its completed record or successful completion result if the record has cleared. Preserve the recorded status even when an obstacle is present.
- **Persistent task** — Require explicit evidence from the host or parent that this multi-step coding task is underway or just finished in Persistent mode. Require the parent's objective and observed progress. Include available validation. Describe obstacles directly. Do not manufacture a goal record, status, or budget.

Neither command spelling nor missing goal tools establish Persistent mode. If neither source qualifies, explain the missing evidence briefly. Do not investigate the repository to fill gaps.

## Report once

Use `milestone` for ongoing work. `completion` requires parent acceptance and, for managed goals, a successful completion of that same goal. Format simple reports directly. Give the objective, status or observed progress, and material evidence or next step. For rich reports or position questions, preserve the supplied stage name or index and total, completed stages, all remaining high-level stages in order, and next checkpoint. Omit unknown stages. Preserve exact check results and the parent's alignment assessment.

When permitted, use the [reporter handoff](references/reporter-handoff.md) for explicitly requested delegation or a useful consistency check on a rich report. If delegation is prohibited or `faye_goal_reporter` is unavailable, format in the parent. Resolve direct conflicts from authoritative evidence or report the conflict.

Before sending, refresh the same managed goal or use its completion result. If the record disappears or changes identity without that result, flag the gap. Report exact usage, budget, and remaining values as supplied. Distinguish an unset budget from unavailable data. For Persistent tasks omit usage unless task-specific figures are supplied or requested. Never estimate or substitute session totals.
