---
name: ui-system-implementation
description: Build or refine browser UI screens, components, and shared systems, including interactions and consumer migrations. Exclude trivial exact-value CSS edits and review-only requests.
---

# UI System Implementation

Build the authorized UI in its host framework. Review or proposal alone grants no write authority. For combined diagnosis and repair, establish the finding first. Keep general app scaffolding and backend work outside this workflow.

## Establish scope and contracts

Read project instructions, inspect current changes and apply [ownership and scope](../../references/ownership-and-scope.md) and [general UI principles](../../references/ui-principles.md). Preserve user changes, public behavior, selectors and accessibility unless replacement is authorized. Protect authored content when editing chrome. Dependency, package-manager, lockfile and framework changes require separate authority.

Define acceptance checks for the changed behavior. Read [web platform](../../references/web-platform.md) and the relevant [web profile](../../references/web-profiles.md). Reuse existing controls, tokens, patterns and assets. Keep single screens local unless other consumers justify sharing.

- For cross-component ownership, use [system architecture](../../references/system-architecture.md). Before changing inputs, events, slots or module boundaries, read [public API contracts](../../references/public-api-contracts.md). Use [migration guidance](../../references/migration-workflow.md) for contract replacements and consumer migrations.
- For stateful work, read [state architecture](../../references/state-architecture.md). For shared tokens, themes, variants, density or overrides, use [visual foundations](../../references/visual-foundations.md) to locate the responsible layer.

## Build and verify

1. For visible changes, use [visual language](../../references/visual-language.md) and [UI usability](../../references/ui-usability.md) to establish the intended experience and qualities to preserve. Resolve open choices with [design specification](../../references/design-specification.md). For a new direction or substantial design decision, carry `ui-visual-design` criteria through the build without repeating approval.
2. Use realistic content and supported states. Apply interaction guidance only where its prerequisites hold. Preserve native state, events and lifecycle. Keep domain commands and mapping at the feature boundary. Report missing integrations. Reserve sample data for labeled demos and design commentary for the handoff.
3. Apply [verification](../../references/verification.md) to affected source, states, interactions and representative sizes. For motion, compare the rendered sequence with the intended path and available reference intervals. Check intermediate states, interruption, reversal, repeated input, feedback and reduced motion where applicable. Preserve working behavior while correcting defects, then repeat affected checks.
4. Follow [evidence storage](../../references/evidence-storage.md) for captures. Report changes, affected consumers, preserved behavior, observations and remaining gaps. Source tests or stills alone cannot prove runtime interactions.
