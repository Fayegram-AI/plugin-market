---
name: simple-paint-n-annotation
description: Draw on a blank canvas or paint, annotate, composite, and transform static PNG, JPEG, or WebP images. Use for deterministic edits. Exclude generative edits and conversion-only requests.
---

# Faye Simple Paint and Annotation

Use a blank canvas for requested new drawings. Resolve the required source image before editing an existing image; if it is unavailable, report the blocker.

## Scope

Build an ordered operation list in pixels. Rectangle dimensions include the stroke. Use the current canvas after each transform.

- Strokes, lines, arrows, rectangles, circles, dots, text, and labels.
- Resize, crop, rotate, horizontal or vertical flip, and global opacity.
- Positioning and compositing one static image over another.

Use `$faye-image-format-converter` for conversion alone and `$faye-image-artifact-audit` for generated-image QA. Semantic retouching, generative fills, and PDF markup require different tools.

## Workflow

1. Read the [editor contract](references/editor-contract.md) before building version 1.0 JSON. Run the editor directly or delegate to an available bundled [faye_image_painter](../../agents/faye-image-painter.toml). For delegation send the absolute contract path, workspace context, source or canvas, ordered operations, destination, output preferences and any explicit replacement permission.
2. Preserve operation order and source format unless requested otherwise. New canvases default to PNG. Use the explicit output path exactly. Set `output.overwrite` only with explicit replacement permission. Omitted destinations use the collision-safe project-local `.faye/artifacts/faye-image-utility/image-editor/` default.
3. For direct execution, run [the editor](../../tools/image_editor.py) by absolute path through `tools/run_python.ps1` on Windows or `tools/run_python.sh` on macOS/Linux. For delegated work, verify the returned result without reapplying the edit. If a required component or operation is unavailable, stop and identify it. Never substitute image generation.
4. Require exit zero and JSON `status: ok`. Check the destination, dimensions, format and ordered `operationsApplied` against the request. Confirm the file is non-empty and its signature matches the reported PNG, JPEG or WebP container. Report discrepancies without claiming success or repeating an uncertain write.

## Response

Return the output path, input path when present, source and output formats, final dimensions, operations applied, and important limitations. Do not paste image bytes or base64 unless explicitly requested.

## Project-local storage

Resolve the plugin root two directories above this skill. Read the [workspace storage protocol](../../references/workspace-storage.md). Use the active project root supplied by the host as `FAYE_WORKSPACE_ROOT` and a fresh task ID as `FAYE_SESSION_ID`. Pass these as `workspace_root` and `session_id` to delegates. Do not change Codex settings.

The launcher prepares isolated dependencies on first use. If the host blocks setup before the tool starts, the parent may request permission to retry the same command once. This limit covers both direct and delegated execution. Stop on denial or an uncertain write. Never install system packages. On unresolved dependency failure return the structured error with every `installInstructions` entry and stop.
