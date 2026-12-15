---
name: repository-debugging
description: Use to diagnose concrete failures, unexpected behavior, or unusually slow tests, builds, runtime, CI, or commands, including requests to fix them; not for speculative review or suite health. Fix only when explicitly requested.
---

# Repository Debugging

For diagnosis only, use read-only checks and recommend the smallest supported fix. This workflow owns an explicitly requested fix and its verification. Applying an already established correction belongs to `$repository-implementation`. A suite-wide assessment of cost, flakiness or maintainability belongs to `$test-suite-health`.

## Diagnose

1. Identify the trigger, environment, expected behavior and actual failure. Reuse established scope. Read [task scope](../../references/task-scope.md) only if the target or permissions remain unclear after discovery or new evidence changes the boundary.
2. Reproduce with a focused command when practical. Otherwise trace the failing path and state the limitation. Find the first divergence in code, fixtures, configuration or data. Distinguish setup problems from defects.
3. For recordings, locate the symptom and align accessible channels with logs or traces using a shared event. A repeated sound or frame alone cannot identify a duplicate callback. Note unavailable channels.
4. Choose a check that distinguishes the leading hypothesis from a plausible alternative. Use contradictory results to narrow the next trace, input or reproduction. If blocked, seek independent evidence. If no check can distinguish the remaining causes, name the missing observation and keep the diagnosis provisional.

## Repair and verify

- Limit authorized edits to the diagnosed cause and affected behavior. Avoid broad catches, skipped tests or weakened assertions that mask failures.
- After a fix, rerun the failing command or a targeted regression check. Run the checks required by the task and applicable repository instructions. If the symptom persists, revisit the diagnosis before making another change.
- Report the affected path, cause or hypothesis, supporting evidence, changes, check results and remaining uncertainty. Identify any required check that could not run and why. `$verification-planning` is a separate, non-automatic skill for a requested verification plan.

## Optional Delegation

Use a bundled agent only when the user requests delegation or a cleanly bounded slice has a material benefit by reducing parent context, enabling useful parallel work, or adding independent review. Otherwise complete the workflow in the parent.

Use `faye_coding_analyst` in `debugging` mode for bounded diagnosis-only work. Use `faye_coding_assistant` in `debugging` mode only for a bounded fix with explicit write authority. If neither is available, keep the same authorization boundary in the parent.
