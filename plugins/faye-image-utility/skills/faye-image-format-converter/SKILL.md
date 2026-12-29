---
name: faye-image-format-converter
description: Convert static JPEG, PNG, or WebP images, or encode and decode them as base64 or data URLs. Use for format conversion only.
---

# Image Format Converter

Use `$simple-paint-n-annotation` for deterministic edits. For byte-exact Base64 encoding or decoding, stop and explain that this converter re-encodes the image even with `--raw-base64`.

## Workflow

1. Run [the converter](scripts/convert_image.py) directly by absolute path through the platform launcher or delegate to an available bundled [image_processor](../../agents/image-processor.toml). For delegation, send `utility: format_conversion`, input, target, options, destination, explicit overwrite permission if given, and workspace context.
2. Require exit zero after the converter checks the container, oriented dimensions, Base64 framing and saved bytes. Match the reported target and destination to the request and confirm the file exists. For Base64, match the reported image container to the requested override or detected source.
3. Report any failure or discrepancy without claiming success, deleting output, substituting another converter or repeating a write with an uncertain outcome.

## Script Contract

Run the script through the selected runtime launcher with:

```text
Windows: powershell -NoProfile -ExecutionPolicy Bypass -File <plugin-root>/tools/run_python.ps1 <skill-root>/scripts/convert_image.py --input <path-or-stdin> --to <jpg|png|webp|base64> [...options]
macOS/Linux: sh <plugin-root>/tools/run_python.sh <skill-root>/scripts/convert_image.py --input <path-or-stdin> --to <jpg|png|webp|base64> [...options]
```

Defaults and rules:

- Python 3.10 or newer and Pillow 12.3.0 or newer with LittleCMS2 support are required.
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

Resolve the plugin root two directories above this skill. Read the [workspace storage protocol](../../references/workspace-storage.md). Use the active project root supplied by the host as `FAYE_WORKSPACE_ROOT` and a fresh task ID as `FAYE_SESSION_ID`. Pass these as `workspace_root` and `session_id` to delegates. Do not change Codex settings.

The launcher prepares isolated dependencies on first use. If the host blocks setup before the tool starts, the parent may request permission to retry the same command once. This limit covers both direct and delegated execution. Stop on denial or an uncertain write. Never install system packages. If any dependency error remains, including unsupported Python, missing pip, missing or outdated Pillow, or unavailable LittleCMS2, return the structured error with every `installInstructions` entry and stop.
