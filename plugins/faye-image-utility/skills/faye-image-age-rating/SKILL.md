---
name: faye-image-age-rating
description: Never auto-invoke. Use only for explicit $faye-image-age-rating requests to estimate MPA, PEGI, EIRIN, CERO, and IMDA ratings from visible image content. Do not use for moderation or age verification.
---

# Faye Image Age Rating

Estimate image age/content ratings through the bundled `faye_image_assessor` and return a validated result. Treat every rating as an informational still-image analogy, never official certification, legal advice, moderation enforcement, display gating, or viewer age verification.

## Contract defaults

- Systems: `all`, expanding to MPA, PEGI, EIRIN, CERO, and IMDA.
- Causes: `all`, reporting present and uncertain visual causes.
- Output: `strict_json`, without surrounding prose.
- Rating scope: the complete visible image, regardless of cause filtering.
- Interactive risks: separate PEGI context, never inferred from artwork alone.

Allow `systems: "auto"` or a non-empty array containing one or several system IDs. Allow cause mode `off` or `selected`; `selected` requires one neutral cause ID. Allow `json_with_summary` or `json_then_summary` only when requested.

Read `references/structured-rating-contract.md` for every request. Read `references/age-rating-systems.md` before rating. Use `references/age-rating-catalog.json`, `references/age-rating-request.schema.json`, and `references/age-rating-result.schema.json` as the machine contract. Never invent identifiers. Emit stable slugs such as `pegi-3` in `ratingId` and exact presentation labels such as `PEGI 3` in `ratingLabel`.

## Workflow

1. Resolve each image to a local path or attachment reference and assign a unique short label. Prefer originals over compressed screenshots.
2. Put an invoker-supplied medium only in that image's `medium` field. Never create `context.medium`. Include other context only when supplied or clearly identified.
3. Resolve the plugin root and this skill root to absolute paths. Select `tools/run_python.ps1` on Windows or `tools/run_python.sh` on macOS/Linux, then pipe the raw request to the absolute `<skill-root>/scripts/validate_age_rating_contract.py` path in `request` mode. Never invoke `py`, `python`, or `python3` directly. Use the normalized JSON as the authoritative handoff.
4. For images with local paths, pipe their normalized request labels and absolute paths to `<skill-root>/scripts/preflight_age_rating_images.py` through the same launcher, e.g. `{"images":[{"label":"sample","source":"C:/images/sample.png"}]}`. Pass the output separately to the assessor. Skip preflight if no image has a local path.
5. Send the normalized request, any preflight output, and absolute skill/contract paths to the bundled `faye_image_assessor` at `../../agents/faye-image-assessor.toml`. Pass stage `determine_medium` outside the public request. Require a JSON object with only `mediumDeterminations`, one entry per image in request order. Preserve supplied media and infer the medium only when `medium` is null. In either case, evaluate only the visible image.
6. Through the launcher, send a JSON object containing `request` and `mediumDeterminations` to the validator in `resolve` mode. Send the exact emitted object as `resolution`, the unchanged normalized request, and stage `assess` to the same assessor.
7. Require one machine-only handoff object containing exactly `result` and `trailingSummary`. This is a candidate, not proof of validation. Use null for `trailingSummary` except for `json_then_summary`, where it must satisfy the structured contract's stable nonblank, no-surrounding-whitespace, and single-line rules. Reject fences, diagnostics, or surrounding prose.
8. Through the launcher, validate a JSON object containing `request` and the candidate `result` in `result` mode. Preserve the exact validated object.
9. For invalid medium, candidate, or handoff structure, send the exact errors to the same assessor with stage `correct_medium` or `correct_result`. Allow at most two correction rounds for medium and two for the result (including handoff/summary corrections), then report the unresolved failure. Rerun the appropriate validator after each correction. If medium changes, rerun resolution before assessment. Never repair visual findings in the parent or invent evidence to make validation pass.
10. Through the launcher, send a JSON object containing `request`, the validated `result`, and `trailingSummary` to `render` mode. A render error uses the same result correction budget and must pass result validation again.
11. Return render-mode stdout verbatim. Do not reconstruct, reformat, summarize, fence, or append text to the rendered response.

The assessor remains read-only at every stage: it never runs a launcher, validator, installer, or filesystem cleanup. The parent owns every such operation. Keep `stage` and `resolution` outside public request/result schemas. If a required native role is unavailable, follow the explicit blocker below.

If the launcher reports any dependency error at a deterministic step, including unsupported Python, missing or outdated Pillow, missing pip, or unavailable LittleCMS2, return its structured error with every `installInstructions` entry and stop. Allow the launcher to install dependencies in the project-local isolated runtime; never install system packages or replace deterministic validation with an unvalidated response.

The preflight describes technical inspectability. Its measurements never determine medium, content causes, or age ratings. Send `workspace_root` and `session_id` as separate execution context, outside the rating request and result. Request examples and field definitions are in [the structured contract](references/structured-rating-contract.md).

## Evidence and uncertainty

- Rate visible pixels, not the context, complete work, or presumed off-screen content.
- Preserve invoker-provided medium. Infer medium only when it is absent, and record the inference and confidence.
- Do not reduce or suppress causes because the image is artwork or stylized.
- In cause mode `all`, set every rating's `hasUnreportedDrivers` to false.
- Each `driverIds` entry must identify a reported `present` or `uncertain` cause. A null `ratingId` has no drivers. Support each `present` cause with visible evidence.
- Lower rating confidence when scale, cropping, compression, stylization, occlusion, or missing context makes the evidence uncertain.
- Use `manual_review_required` when a responsible estimate depends on missing evidence or falls outside a system's normally classifiable range.
- Use `unable_to_assess` only when the image is unavailable or uninspectable.
- Do not identify real people or infer sensitive personal traits.

If the bundled assessor is unavailable, stop the rating and name the missing agent. For Codex projects, link to [agent setup and recovery](../../tools/CODEX_SETUP.md).

## Project-local storage

Before managed writes or runtime setup, read the [workspace storage protocol](../../references/workspace-storage.md). Pass children the active absolute `workspace_root` and a fresh `session_id`. Launchers require `FAYE_WORKSPACE_ROOT` and accept `FAYE_SESSION_ID` for cached setup validation.
