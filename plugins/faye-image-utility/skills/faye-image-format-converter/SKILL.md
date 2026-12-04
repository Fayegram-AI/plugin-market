---
name: faye-image-format-converter
description: Convert static JPEG, PNG, or WebP images, or encode and decode them as base64 or data URLs. Use for format conversion only.
---

# Image Format Converter

Use `$simple-paint-n-annotation` for resizing, cropping, and other deterministic edits.

## Workflow

1. Spawn the bundled `image_processor` subagent defined at `../../agents/image-processor.toml` from this skill folder.
2. Send the subagent the input path or base64 text/stdin source, target format, optional source format, optional output path, explicit overwrite authorization when requested, optional background color, optional base64 container format, and raw-base64 preference.
3. Require the subagent to run `scripts/convert_image.py` from this skill folder through the plugin-root `tools/run_python.ps1` launcher on Windows or `tools/run_python.sh` on macOS/Linux for every conversion.
4. Do not perform conversion directly in the parent thread and do not claim success from reasoning alone.
5. If the agent or script is unavailable, stop and name the missing component. For a missing Codex agent, link to [agent setup and recovery](../../tools/CODEX_SETUP.md).

Include `utility: format_conversion`, the absolute `workspace_root`, and a fresh `session_id` in the `faye_image_utility_request` handoff.

## Script Contract

Run the script through the selected runtime launcher with:

```text
Windows: powershell -NoProfile -ExecutionPolicy Bypass -File <plugin-root>/tools/run_python.ps1 <skill-root>/scripts/convert_image.py --input <path-or-stdin> --to <jpg|png|webp|base64> [...options]
macOS/Linux: sh <plugin-root>/tools/run_python.sh <skill-root>/scripts/convert_image.py --input <path-or-stdin> --to <jpg|png|webp|base64> [...options]
```

Defaults and rules:

- Python 3.10 or newer and Pillow 12.3.0 or newer with LittleCMS2 support are required. If the launcher reports any dependency error, including unsupported Python, missing or outdated Pillow, missing pip, or unavailable LittleCMS2, report every `installInstructions` entry and stop. Allow automatic isolated project-local setup; never install system packages.
- For stdin, use `--input -` on macOS/Linux and `--input=-` with the Windows PowerShell launcher.
- `--from auto` first uses an existing file, then recognizes data URLs or strict raw base64 that decodes to a supported image. A nonexistent path is reported as missing instead of being mislabeled as invalid base64.
- Base64 input accepts `.txt`, `.b64`, raw base64, data URLs, and stdin.
- Base64 output writes a text file. It writes a data URL by default; `--raw-base64` writes only the base64 payload. `--raw-base64` and `--base64-format` are valid only with `--to base64`.
- If converting to `base64`, the encoded image container defaults to the source image format. Use `--base64-format` to force `jpg`, `png`, or `webp`.
- JPEG output flattens transparency onto `--background` when provided, otherwise white.
- With no `--output`, the script writes under `.faye/artifacts/faye-image-utility/format-converter/` in the project selected by `FAYE_WORKSPACE_ROOT`. It adds a suffix on collision.
- If `--output` is specified, its suffix must match the target: `.jpg` or `.jpeg` for `jpg`, `.png` for `png`, `.webp` for `webp`, and `.txt` or `.b64` for `base64`.
- A new explicit output path is written normally. If it already exists, the script stops unless `--force` was explicitly requested. `--force` requires an explicit `--output` path and is never applied to implicit destinations.
- Animated or multi-frame inputs are unsupported and must fail clearly.
- Image, base64, and stdin inputs are limited to 256 MiB. Decoded images may contain at most 128 million pixels and no edge may exceed 32,768 pixels. For large base64 inputs, use stdin or a `.b64` file instead of a command-line argument.
- Valid source profiles are normalized to sRGB and outputs embed sRGB. EXIF orientation is baked into pixels; valid DPI is retained for PNG and JPEG; source EXIF, GPS, XMP, comments, and other ancillary metadata are stripped.

## Response

Return the output path, source format, target format, and any important notes. Do not paste base64 output unless the user explicitly asks for the content.

## Project-local storage

Before managed writes or runtime setup, read the [workspace storage protocol](../../references/workspace-storage.md). Pass children the active absolute `workspace_root` and a fresh `session_id`. Launchers require `FAYE_WORKSPACE_ROOT` and accept `FAYE_SESSION_ID` for cached setup validation.
