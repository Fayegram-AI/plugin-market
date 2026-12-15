---
name: ui-visual-design
description: Define, refine, or critique the visual direction and interaction feel of a browser UI screen or component. Exclude exact-value style edits and source-only architecture reviews.
---

# UI Visual Design

Start from the brief, screenshot, recording or existing UI. Establish what people should accomplish, understand and experience. Read [ownership and scope](../../references/ownership-and-scope.md) for authority and chrome/content boundaries. Inspect source only when the design depends on it.

## Choose a direction

- Decide whether to refine the existing language, match a reference or create a requested new direction. Apply [general UI principles](../../references/ui-principles.md) and [visual language](../../references/visual-language.md). State material assumptions. Avoid category presets, universal taste scores and presenting preferences as defects.
- Use [design specification](../../references/design-specification.md) to coordinate composition, type, color, imagery and interaction. Compare alternatives with the same content and constraints only when they resolve a consequential question. Extract relationships from references. Distinguish observation, inference and proposal.
- Static composition can be complete. For dynamic references, use [recording evidence](../../references/inspection-workflow.md#inspect-a-recording) to separate observed timing and feedback from proposed behavior. Specify continuity, interruption, reduced motion and observable acceptance criteria for the target's supported inputs and channels.

## Check the experience

Use [UI usability](../../references/ui-usability.md) to check action priority, labels, navigation, feedback and recovery. Test the direction against realistic content, available assets, relevant states and repeated use. Specify reflow, fallbacks and qualities to preserve across sizes and inputs.

Select the applicable [web profile](../../references/web-profiles.md). Read [web platform](../../references/web-platform.md) for controls or browser behavior and [visual foundations](../../references/visual-foundations.md) for shared tokens, themes, variants or density. Keep local composition local.

## Deliver

- Provide a proportionate specification or prioritized critique with decisions, rationale, constraints and acceptance criteria. Keep annotations and rationale separate from product copy.
- Design alone authorizes neither source edits nor a saved document. If a build is requested, continue directly with `ui-system-implementation`, carry over the criteria, check the render and reconcile material differences.
- Use `ui-system-architecture` for ownership or reusable contracts and `ui-inspection` for requested rendered assessments. Follow [evidence storage](../../references/evidence-storage.md) for captures. Honor any ban on filesystem writes.
