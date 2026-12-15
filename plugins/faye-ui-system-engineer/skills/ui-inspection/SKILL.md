---
name: ui-inspection
description: Inspect browser UI in a live session, screenshots or recordings for visual quality, usability, layout and interaction feedback. Assess sound only when relevant to the interface.
---

# UI Inspection

Establish the surface, intended use and experience, comparison basis and available evidence. Read [ownership and scope](../../references/ownership-and-scope.md) and the [inspection workflow](../../references/inspection-workflow.md). Select the relevant [web profile](../../references/web-profiles.md).

## Match claims to evidence

- **Screenshots** support visible states only. Appearance alone cannot prove keyboard behavior, accessible names, measured contrast or transitions.
- **Recordings** show captured events. Identify the source, interval and accessible channels. Check surrounding frames for capture artifacts. Distinguish depicted behavior from live reproduction. An unavailable track cannot establish silence.
- **Live browser** — Read [web platform](../../references/web-platform.md) and relevant [verification checks](../../references/verification.md). Exercise representative sizes and interaction paths. Report only what you tested.

## Assess and report

Use [general UI principles](../../references/ui-principles.md), [visual language](../../references/visual-language.md) and [UI usability](../../references/ui-usability.md) to assess composition, character, content, consistency, control and feedback. Identify qualities to preserve. For shared visual issues with source, locate the owner via [visual foundations](../../references/visual-foundations.md). Read [state architecture](../../references/state-architecture.md) only for stateful behavior.

Prioritize findings by impact and group shared causes. Cite the surface, state, known size and evidence. Separate supported causes from hypotheses. Recommend a bounded correction and a way to verify it. Recheck requested fixes and name skipped checks.

Stay read-only unless authorized to implement. Use `ui-system-review` for source diagnosis, `ui-visual-design` for direction and `ui-system-implementation` for requested repairs. Continue authorized mixed requests directly. The parent retains browser control and final judgment when using the optional [UI reviewer](../../references/reviewer.md).

Prefer in-memory evidence. Follow [evidence storage](../../references/evidence-storage.md) before saving captures. An explicit ban on filesystem writes takes precedence.
