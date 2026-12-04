---
name: coding-goal-guardrails
description: Use for a new multi-step coding /goal, explicitly resuming an interrupted, paused, or blocked goal, or a guardrails request; not for ordinary active-goal continuation, validation, milestones, or final reporting.
---

# Coding Goal Guardrails

Keep the run scoped, observable, git-conscious, and evidence-checked without replacing normal implementation judgment. Once the goal has established these guardrails, do not re-invoke the skill for routine turns inside the same active run.

Keep the objective, scope, done condition, lifecycle state, authorization, and final acceptance with the parent. The ledger records facts and decisions, the reporter formats them, and fresh review advises on the done condition. The parent decides whether the evidence supports completion.

## Reference Loading

- Read `references/git-handling-policy.md` before creating or switching branches, staging files, or committing.
- Read `references/goal-ledger-template.md` when a goal is long-running, multi-step, resumed after compaction, or needs durable observability.
- Read `references/subagent-routing.md` before delegating side work or using the bundled `faye_goal_fresh_review` agent.
- Read `references/handoff-template.md` before final handoff or goal completion.
- Read `references/anti-overlap.md` when scope overlaps the focused coding skills, Codex utility, or GitHub workflows.

## Workflow

1. Gate the request. Confirm the current turn creates a new multi-step coding `/goal`, explicitly resumes or reopens a previously interrupted, paused, or blocked coding goal, or directly asks to establish its guardrails. If this is an ordinary continuation inside an active goal, or the goal is not coding-focused, do not use this skill.

2. Establish the goal basics. Keep the objective, constraints, validation signal, non-goals, and stop condition visible. Ask only when ambiguity would make implementation unsafe or untestable.

3. Inspect state before edits. Read project instructions, relevant manifests, and the current git status. Treat pre-existing changes as user-owned unless the user explicitly says otherwise.

4. Select focused coding skills only for outcomes requested in the current turn. An active goal alone does not trigger them.

5. Maintain lightweight observability. Keep a compact ledger with current status, changed files, validation, parent decisions, subagent findings, git state, and resume summary. Record facts without deriving new scope or lifecycle state. Use a durable file only when the goal is long-running or likely to span sessions. If this skill chooses a fallback path, use `.faye/state/faye-coding-assistant/coding-goal-guardrails/`. Use `$report-coding-goal-progress` only when the current request asks for a milestone, status, or completion report. Do not invoke it automatically at implementation or validation checkpoints, blocked transitions, or goal completion.

6. Apply existing Git authorization to the exact branch or commit action and known changes. Resolve uncertainty about ownership or effects before acting.

7. Use subagents sparingly. Use read-only side agents for repo mapping, plan critique, noisy log triage, documentation/API lookup, risk scanning, or fresh review. Use `faye_coding_analyst` for bounded read-only coding analysis and `faye_coding_assistant` only for bounded implementation or fix work with explicit write authority. Subagents do not own the whole goal. Review findings do not change scope or completion until the parent accepts them.

8. Handoff cleanly. Render the parent-accepted outcome and distinguish changed files, validation passed/failed/not run, git branch/status, commits if any, remaining risk, and the next action or stop reason. Do not conduct another review here.

The [Git policy](references/git-handling-policy.md) defines branch and milestone-commit permissions, explicit prohibitions, and their natural-language equivalents. A direct instruction to branch or commit requires that action when safe.

## Completion Standard

Do not mark a goal complete unless the done condition has actually been met and the final handoff includes validation evidence or honest skipped-check notes. Use `blocked` only when the authoritative goal lifecycle rules permit it; otherwise report the concrete obstacle while the goal remains active.

## Project-local storage

For managed writes, use the [workspace storage protocol](../../references/workspace-storage.md). Pass the active absolute `workspace_root` and a fresh task-session ID to child workflows.
