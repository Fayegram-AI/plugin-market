---
name: report-coding-goal-progress
description: Use for a requested milestone, status, or completion report from an authoritative active, blocked, or just-completed coding /goal snapshot; not for automatic checkpoints, plan briefings, or general project status.
---

# Report Coding Goal Progress

Report the parent’s recorded goal state and decisions. The parent owns lifecycle changes and acceptance.

## Establish the snapshot

Confirm the current request asks for a coding `/goal` milestone, status, or completion report. Do not invoke or rerun this skill automatically at checkpoints. Use `milestone` for an active or blocked goal. Use `completion` only after the parent establishes that the done condition is satisfied.

Read `get_goal` or its runtime equivalent. If it no longer returns a just-completed goal, use the parent's successful completion result. If neither source establishes a qualifying goal, say so in one sentence. Never create a goal to produce a report.

Use the existing plan, ledger, or parent context for completed, current, and remaining work, scope, validation, accepted risks, and relevant Git state. Report the parent's alignment assessment or `not_assessed`. For a richer report or an explicit question about position, include the authoritative current stage name or index and total, completed stages, all remaining high-level stages in order, and the next checkpoint when the parent plan, ledger, or supplied goal context provides them. Do not infer absent stages or investigate the repository to fill gaps.

## Present the result

Format a simple milestone or completion report directly with a short heading and three to five bullets. Include `Goal`, `Status`, and `Usage`. Include `Position` and `Horizon` when the user asks or a richer report warrants them and stage data is available. Do not force either field into a trivial report.

For a richer snapshot or requested delegation, pass the compact evidence to the bundled `faye_goal_reporter` at plugin-relative `agents/faye-goal-reporter.toml`. Read [the reporter handoff](references/reporter-handoff.md) when delegating. Format in the parent if the agent is unavailable. Preserve exact command results. If the reporter returns `Input inconsistency`, correct the inputs and retry if the facts are available. Otherwise report the conflict.

Refresh the authoritative goal state after synthesis. Render exact tokens used, configured budget, and remaining tokens as provided. Use the successful completion result for a goal that has left the tool, and label missing usage fields `unavailable`. Present one concise report.
