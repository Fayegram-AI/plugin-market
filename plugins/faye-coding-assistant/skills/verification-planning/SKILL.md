---
name: verification-planning
description: Plan requested test coverage, commands or manual checks, including before authorized execution. Exclude suite health, running a named command, already-specified test edits and incidental verification. Planning does not edit or run checks.
---

# Verification Planning

Address material, ambiguous, or high-risk verification decisions inside the requested planning outcome. Do not invoke this skill merely because another coding workflow mentions tests or encounters verification uncertainty.

## Steps

1. Identify changed behavior, public contracts, and highest-risk failure modes.
2. Inspect manifests, CI configuration and nearby tests. Match actual assertions and available results to the failure modes. Use the [test gap criteria](../../references/test-gaps.md) when evidence is missing or limited.
3. Recommend the narrowest command or check and state what it would prove.
4. Recommend the smallest coverage addition only when existing tests cannot catch a credible regression. Otherwise recommend preserving current tests.
5. Escalate the proposed checks only when the changed boundary or demonstrated risk requires it. Stop once they cover the material risks and any residual gaps are explicit.

## Test Policy

Prefer extending an existing test. Recommend another layer only when it covers a distinct behavior or failure mode.

Fixtures, mocks, snapshots, test helpers, and coverage at multiple layers are valid when they protect independent behavior; their presence alone is not a reason to test or expand them. Do not reproduce the production algorithm inside a test merely to compare identical logic.

## Execution boundaries

A direct request to run named existing commands is execution, not verification planning. Run those commands in the parent or the owning execution workflow without invoking this skill.

A direct request to add or update already-specified tests without choosing a test layer, coverage boundary, command, or QA strategy is implementation rather than verification planning.

A request to assess execution cost, flakiness, overlap, isolation, or maintainability across an existing suite belongs to `$test-suite-health`.

Do not run proposed commands as part of this planning workflow or edit files. After recording the plan, continue only with work the user already authorized. Stop if the user requested the plan alone or wants to review it first.

- **Select and run checks:** let the parent run only the selected commands as a bounded execution step.
- **Plan and implement coverage:** let the parent continue with only that bounded coverage in the same turn through `$repository-implementation`. If no material coverage gap remains, do not enter test implementation. This skill does not load or invoke implementation automatically.

## Selection Guide

- Unit tests: pure logic, parsing, validation, and edge cases.
- Integration tests: database, network, filesystem, service, and module boundary behavior.
- E2E or browser checks: user workflows, frontend rendering, and accessibility sensitive UI.
- Type checks and lint: typed contracts, generated code, and broad API shape.
- Build or package checks: bundling, exports, deployment, and asset paths.
- Manual smoke checks: missing or costly automation; state exact steps and expected results.

## Optional Delegation

Use a bundled agent only when the user requests delegation or a cleanly bounded slice has a material benefit by reducing parent context, enabling useful parallel work, or adding independent review. Otherwise complete the workflow in the parent.

Use `faye_coding_analyst` in `verification` mode for bounded read-only planning. Do not delegate test or repository edits from this skill. If the analyst is unavailable, retain the same read-only boundary in the parent.

## Output

```text
Recommended checks:
- command or manual steps: expected result and what it establishes

Coverage to add (recommendation only):
- file or behavior: reason

Residual risk:
- [blocking | recommended | informational] what remains unverified, when material
```
