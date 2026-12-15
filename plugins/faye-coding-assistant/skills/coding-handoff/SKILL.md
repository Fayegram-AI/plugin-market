---
name: coding-handoff
description: Prepare requested handoffs, including PR descriptions and continuation context, from supplied facts or bounded change evidence. Exclude ordinary status/completion/plan briefings, delivery, implementation, and independent diagnosis or review. Read-only.
---

# Coding Handoff

Prepare transferable content for the requested recipient and purpose. Do not use it as an ordinary progress, status, completion, or next-step response layer.

## Evidence and authority

Work from supplied facts first. Fill material gaps only from a user-named change surface using Git status, diffs, commit metadata, named files, and already-recorded validation evidence. Identify unavailable verification, deployment or approval facts explicitly.

- Never edit repository files. Do not diagnose failures, perform code review, or broadly explore the repository to fill gaps.
- Do not run tests, builds, lint, type checks, or other fresh verification for a handoff. For a separately requested named check, the parent completes that bounded step before this workflow formats the recorded result.
- Do not create, select, navigate to, or message another coding task or session. If the user requests delivery, the parent may use native task-management capabilities after drafting, but delivery remains outside this skill.

## Write for each audience

Draft each requested version separately. Honor the requested format and required templates. Preserve material risks and verification gaps without expanding scope.

- **Public PR or release notes** — Lead with the observable change and required reader action. Include relevant checks and limitations. Omit private identifiers, approval history, deliberations and unrelated work.
- **Maintainer handoff** — Identify changed paths, behavior, verification results and steps needed to migrate or recover.
- **Task transfer** — Include outstanding decisions in portable continuation context for another coding task or session. Mention failed approaches only when they affect the next action or prevent repeated work. Adapt this outline as needed.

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

Use `faye_coding_analyst` in `handoff` mode only when the user requests delegation or synthesizing a substantial, bounded evidence set materially reduces parent context. Otherwise complete the workflow in the parent. Keep simple PR descriptions, supplied-fact handoffs, and small continuation packages in the parent unless the user requests delegation. Delegation must follow the same evidence boundary and must not introduce independent review or new investigation.
