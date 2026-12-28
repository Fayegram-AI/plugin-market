---
name: code-review
description: Use for a requested general review of a diff, PR, branch, module, or named code surface, including when fixes are also requested; not for phased review, concrete-failure diagnosis, or suite health. Establish findings before authorized remediation.
---

# Code Review

Use `$phase-implementation-review` for current-phase, cumulative, or final review within a phased implementation. Follow the [shared review contract](../../references/review-contract.md) for read-only review, reporting and the handoff to explicitly authorized fixes.

## Steps

1. Identify the requested general review surface: current diff, branch diff, PR patch, named files, module, subsystem, or implementation. After normal discovery, read [task scope](../../references/task-scope.md) only if the project, change set, review breadth, or permitted actions remain materially ambiguous, or new evidence makes the established boundary inadequate. Reuse established scope during continuation.
2. Trace a credible trigger through the affected code and compare the observable result with the expected contract.
3. Assess existing tests against the behavior under review and its regression risks. Use `$verification-planning` only for a separately requested verification plan.
4. Confirm the findings and report them using the shared review contract.

## Rules

- For diff, patch, or PR reviews, report issues introduced by or directly relevant to the reviewed change. For named-file reviews, assess the complete requested file surface.
- Review of named test code remains here. A suite-wide assessment of test cost, flakiness, overlap, isolation, or maintainability belongs to `$test-suite-health`.
- Ordinary repository tracing needed to understand the review stays in this workflow and does not activate `$codebase-exploration`.

## Optional Delegation

Use a bundled agent only when the user requests delegation or a cleanly bounded slice has a material benefit by reducing parent context, enabling useful parallel work, or adding independent review. Otherwise complete the workflow in the parent.

Use `faye_coding_analyst` in `review` mode for a bounded read-only review slice. Do not delegate write work from this skill. If the analyst is unavailable, retain the same review boundaries in the parent.
