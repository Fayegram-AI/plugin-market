---
name: faye-image-format-converter
description: Convert static JPEG, PNG, or WebP images, or encode and decode them as base64 or data URLs. Use for format conversion only.
---

# Image Format Converter

Use `$simple-paint-n-annotation` for deterministic edits. For byte-exact Base64 encoding or decoding, stop before delegation and explain that this converter re-encodes the image even with `--raw-base64`.

## Workflow

1. Delegate to [image_processor](../../agents/image-processor.toml). Send a `faye_image_utility_request` with `utility: format_conversion`, absolute `workspace_root`, fresh `session_id`, input, target and requested options. Pass overwrite authorization only when explicit.
2. Require the agent to run `scripts/convert_image.py` through the platform launcher. The converter checks the container, oriented dimensions and any Base64 framing before writing, then compares the saved bytes. Require a successful result matching the request. Never convert in the parent or report unverified success.
3. If the agent or script is unavailable, name the missing component and stop. For a missing agent in Codex, link to [Codex project setup](../../tools/CODEX_SETUP.md).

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
- Base64 output is a data URL in a text file. `--raw-base64` removes only the URL prefix. The container defaults to the source format. Override with `--base64-format jpg|png|webp`. Both options require `--to base64`.
- JPEG output flattens transparency onto `--background` when provided, otherwise white.
- With no `--output`, the script writes under `.faye/artifacts/faye-image-utility/format-converter/` in the project selected by `FAYE_WORKSPACE_ROOT`. It adds a suffix on collision.
- If `--output` is specified, its suffix must match the target: `.jpg` or `.jpeg` for `jpg`, `.png` for `png`, `.webp` for `webp`, and `.txt` or `.b64` for `base64`.
- A new explicit output path is written normally. If it already exists, the script stops unless `--force` was explicitly requested. `--force` requires an explicit `--output` path and is never applied to implicit destinations.
- Animated or multi-frame inputs are unsupported and must fail clearly.
- Image, base64, and stdin inputs are limited to 256 MiB. Decoded images may contain at most 128 million pixels and no edge may exceed 32,768 pixels. For large base64 inputs, use stdin or a `.b64` file instead of a command-line argument.
- Outputs embed sRGB and apply EXIF orientation to the pixels. PNG and JPEG retain valid DPI. The converter normalizes valid color profiles to sRGB and strips source EXIF, GPS, XMP, comments and other ancillary metadata.

## Response

Return the output path, source format, target format, and any important notes. Do not paste base64 output unless the user explicitly asks for the content.

## Project-local storage

Before managed writes or runtime setup, read the [workspace storage protocol](../../references/workspace-storage.md). Pass children the active absolute `workspace_root` and a fresh `session_id`. Launchers require `FAYE_WORKSPACE_ROOT` and accept `FAYE_SESSION_ID` for cached setup validation.
