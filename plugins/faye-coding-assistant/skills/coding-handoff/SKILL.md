---
name: coding-handoff
description: Prepare requested handoffs, including PR descriptions and continuation context, from supplied facts or bounded change evidence. Exclude ordinary status/completion/plan briefings, delivery, implementation, and independent diagnosis or review. Read-only.
---

# Coding Handoff

Write for the requested recipient. Do not use it as an ordinary progress, status, completion, or next-step response layer.

## Evidence and authority

Work from supplied facts first. Fill material gaps only from a user-named change surface using Git status, diffs, commit metadata, named files, and already-recorded validation evidence. Identify unavailable verification, deployment or approval facts only when material to the recipient’s decision. Keep observations, unknowns and untested cases separate unless evidence connects them. Never invent a motive, cause or fix. Label necessary inferences.

- Never edit repository files. Do not diagnose failures, perform code review, or broadly explore the repository to fill gaps.
- Do not run tests, builds, lint, type checks, or other fresh verification for a handoff. For a separately requested named check, the parent completes that bounded step before this workflow formats the recorded result.
- Do not create, select, navigate to, or message another coding task or session. If the user requests delivery, the parent may use native task-management capabilities after drafting, but delivery remains outside this skill.

## Write for each audience

Draft each version separately. Requested formats and required templates take precedence over the defaults below. Preserve material risks and verification gaps. Distinguish requests already made from actions the recipient must take. Keep private identifiers, approval history, deliberations and unrelated work out of public copy.

- **PR description** — Explain the documented problem and how the change addresses it. If the rationale is unknown, lead with the observable change. Include relevant review risks and checks. Skip “This PR” openings and change inventories.
- **Release notes** — Describe the user-visible effect, material limitations and any action users need to take.
- **Maintainer handoff** — Identify affected paths, behavior, verification and migration or recovery steps.
- **Task transfer** — Provide portable continuation context for another coding task or session. Include open decisions and failed approaches that affect the next action. Adapt this outline as needed.

```text
Objective: outcome and scope
Current: active work
Completed: durable changes
Remaining: ordered work
Evidence: recorded checks and repository state
Risks: unresolved issues and missing verification
Resume: next authorized action
```

## Optional Delegation

Use `faye_coding_analyst` in `handoff` mode only when the user requests delegation or synthesizing a substantial, bounded evidence set materially reduces parent context. Otherwise complete the workflow in the parent. Keep simple PR descriptions, supplied-fact handoffs, and small continuation packages in the parent unless the user requests delegation. Delegation must not introduce independent review or new investigation.
