---
name: faye-image-age-rating
description: Never auto-invoke. Use only for explicit $faye-image-age-rating requests to estimate MPA, PEGI, EIRIN, CERO, and IMDA ratings from visible image content. Do not use for moderation or age verification.
---

# Faye Image Age Rating

Estimate image age/content ratings through an independent assessor and return a validated result. Treat every rating as an informational still-image analogy, never official certification, legal advice, moderation enforcement, display gating, or viewer age verification.

## Contract defaults

- Systems: `all`, expanding to MPA, PEGI, EIRIN, CERO, and IMDA.
- Causes: `all`, reporting present and uncertain visual causes.
- Output: `strict_json`, without surrounding prose.
- Rating scope: the complete visible image, regardless of cause filtering.
- Interactive risks: separate PEGI context, never inferred from artwork alone.

Allow `systems: "auto"` or a non-empty array containing one or several system IDs. Allow cause mode `off` or `selected`; `selected` requires one neutral cause ID. Allow `json_with_summary` or `json_then_summary` only when requested.

Read the [structured contract](references/structured-rating-contract.md) for every request and the [system criteria](references/age-rating-systems.md) before judging ratings. Use the [catalog](references/age-rating-catalog.json), [request schema](references/age-rating-request.schema.json) and [result schema](references/age-rating-result.schema.json) for identifiers, labels and structure.

## Workflow

Use the bundled [faye_image_assessor](../../agents/faye-image-assessor.toml) when selectable. If the host does not offer that role, delegate only the rating task to one fresh subagent. Apply the bundled read-only and reasoning settings where supported. Pass absolute paths to the agent file and [rating protocol](references/assessor-protocol.md). Require the assessor to read and follow the agent’s `developer_instructions` and protocol, inspect the supplied images and consult only the relevant references. Keep that assessor for all stages. If independent assessment or the protocol is unavailable, stop and name the blocker. Never bypass a host restriction.

1. Give each local image or attachment a unique label. Prefer originals. Make the image accessible to the assessor by absolute path or supported attachment handoff. Never assume it can see the parent’s attachments. Include only supplied context. Put supplied medium in the image's `medium` field, never `context.medium`.
2. Use the plugin's `tools/run_python.ps1` (Windows) or `tools/run_python.sh` (macOS/Linux) with absolute script paths for every step. Pipe the raw request to `<skill-root>/scripts/validate_age_rating_contract.py` in `request` mode. Retain the normalized request unchanged.
3. For local images only, send normalized labels and absolute paths to `<skill-root>/scripts/preflight_age_rating_images.py` as `{"images":[{"label":"sample","source":"C:/images/sample.png"}]}`.
4. Send `utility: age_rating`, the normalized request, separate preflight output and absolute contract paths to the assessor with stage `determine_medium`. Require only `mediumDeterminations`, one per image in order. Preserve supplied media and evaluate only the visible image.
5. Run `resolve` with `request` and `mediumDeterminations`. Retain its exact output as `resolution`. Send both `request` and `resolution` to the same assessor with stage `assess`.
6. Accept only a JSON object with `result` and `trailingSummary`. Require a null summary except for `json_then_summary`, which uses the structured contract's single-line summary.
7. Run `result` with the retained `request`, `resolution` and candidate `result`. Never rebuild the resolution from candidate findings. Before rendering, check that each `present` finding cites concrete evidence from its declared source and that findings and summaries agree.
8. Send exact validation errors or specific evidence gaps to the same assessor for `correct_medium` or `correct_result`. Withhold unsupported, placeholder or contradictory findings. Never repair findings in the parent. Allow at most two correction rounds per stage. Handoff, evidence, summary and render errors share the result budget. Repeat validation and evidence review after corrections. A medium change requires fresh resolution and assessment. Stop and report unresolved errors.
9. Run `render` with the retained `request`, `resolution`, validated `result` and `trailingSummary`. Return render-mode stdout verbatim.

The parent owns validation and runtime setup. The read-only assessor never runs a launcher, validator, installer or cleanup. Keep `stage` and `resolution` outside public schemas.

Never replace deterministic validation with an unvalidated response.

The preflight describes technical inspectability. Its measurements never determine medium, content causes, or age ratings. Send `workspace_root` and `session_id` as separate execution context, outside the rating request and result. Request examples and field definitions are in [the structured contract](references/structured-rating-contract.md).

## Evidence and uncertainty

- Rate visible pixels, not the context, complete work, or presumed off-screen content.
- Preserve invoker-provided medium. Infer medium only when it is absent, and record the inference and confidence.
- Do not reduce or suppress causes because the image is artwork or stylized.
- In cause mode `all`, set every rating's `hasUnreportedDrivers` to false.
- Each `driverIds` entry must identify a reported `present` or `uncertain` cause. A null `ratingId` has no drivers. Support each `present` cause with visible evidence.
- Lower rating confidence when scale, cropping, compression, stylization, occlusion, or missing context makes the evidence uncertain.
- Use `manual_review_required` when missing evidence or system criteria leave adjacent ratings unresolved, evidence is disputed or content may fall outside the classifiable range. Withhold only unsupported estimates and preserve every requested system.
- Use `unable_to_assess` only when the image is unavailable or uninspectable.
- Do not identify real people or infer sensitive personal traits.

## Project-local storage

Resolve the plugin root two directories above this skill. Read the [workspace storage protocol](../../references/workspace-storage.md). Use the active project root supplied by the host as `FAYE_WORKSPACE_ROOT` and a fresh task ID as `FAYE_SESSION_ID`. Pass these as `workspace_root` and `session_id` to delegates. Do not change Codex settings.

The launcher prepares isolated dependencies on first use. If host restrictions block setup before the tool starts, request permission through the host to retry the same command once. If any dependency error remains, including unsupported Python, missing pip, missing or outdated Pillow, or unavailable LittleCMS2, return the structured error with every `installInstructions` entry and stop. Never install system packages.
