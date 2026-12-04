---
name: code-review
description: Use for a requested general review of a diff, PR, branch, module, or named code surface, including when fixes are also requested; not for phased review, concrete-failure diagnosis, or suite health. Establish findings before authorized remediation.
---

# Code Review

Use `$phase-implementation-review` instead for current-phase, cumulative, or final review framed by the same phased implementation run. Read the [shared review contract](../../references/review-contract.md) before conducting the review.

## Steps

1. Identify the requested general review surface: current diff, branch diff, PR patch, named files, module, subsystem, or implementation. After normal discovery, read [task scope](../../references/task-scope.md) only if the project, change set, review breadth, or permitted actions remain materially ambiguous, or new evidence makes the established boundary inadequate. Reuse established scope during continuation.
2. Read surrounding code, tests, and contracts needed to understand behavior.
3. Assess existing tests against the behavior under review and its regression risks. Use `$verification-planning` only for a separately requested verification plan.
4. Confirm the findings and report them using the shared review contract.

## Rules

- Establish and preserve findings without editing files, creating tests, or delegating write work from the review stage. For an explicitly authorized compound request, follow the shared contract into remediation without an intermediate completion announcement or repeated approval.
- For diff, patch, or PR reviews, report issues introduced by or directly relevant to the reviewed change. For named-file reviews, assess the complete requested file surface.
- Review of named test code remains here. A suite-wide assessment of test cost, flakiness, overlap, isolation, or maintainability belongs to `$test-suite-health`.
- Ordinary repository tracing needed to understand the review stays in this workflow and does not activate `$codebase-exploration`.

## Optional Delegation

Use a bundled agent only when the user requests delegation or a cleanly bounded slice has a material benefit by reducing parent context, enabling useful parallel work, or adding independent review. Otherwise complete the workflow in the parent.

Use `faye_coding_analyst` in `review` mode for a bounded read-only review slice. Do not delegate write work from this skill. If the analyst is unavailable, retain the same review boundaries in the parent.
