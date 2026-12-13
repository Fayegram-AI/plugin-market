# Faye Image Utility

Inspect generated images, convert files, or add labels and annotations. You can also request informational image age-rating estimates with the visible reasons behind them.

## Web tools

Faye Image Utility is also available as web tools for inspecting and comparing images, converting formats, and drawing or annotating. Conversion and editing run in your browser.

Use the tools directly, or work with a compatible agent:

- **MCP and MCP Apps:** Connect through MCP to open the interactive tools in a compatible MCP Apps host.
- **WebMCP:** A compatible browser agent can discover and use the tools while the page is open.

Artifact Audit and Age Rating use your connected agent and require the corresponding Faye assessment skill. Your agent supplies the assessment.

[Open web tools ↗](https://basic-image-tools.fayegram.com) · [Connection help ↗](https://basic-image-tools.fayegram.com/help)

The web tools and installed plugin have separate runtimes and releases. Use the plugin’s skills below for image work in a local project.

## Identity

- Stable plugin ID: `faye-image-utility`
- Display name: `Faye Image Utility`
- Version: `0.1.0-beta.7`
- Publisher: [Fayegram](https://fayegram.com)
- Publishing team: `Fayegram`
- Legal owner: `Semicolon, LLC`
- Website: [Faye Plugin Market](https://plugin-market.fayegram.com)
- Repository: [plugin-market](https://github.com/Fayegram-AI/plugin-market)
- Icon asset: `assets/icon.png`, referenced by `interface.composerIcon` and `interface.logo`

## Contents

<details>
<summary>Package files</summary>

```text
<plugin-root>/
    .codex-plugin/plugin.json
    .grok-plugin/plugin.json
    plugin.json
    LICENSE
    FAYEGRAM_ASSETS.md
    agents/faye-image-assessor.toml
    agents/faye-image-painter.toml
    agents/image-processor.toml
    assets/icon.png
    references/workspace-storage.md
    shared/python/faye_image_common/
        __init__.py
        formats.py
        limits.py
        paths.py
        pillow_io.py
        pillow_output.py
    shared/python/faye_image_editor/
        __init__.py
        cli.py
        document.py
        errors.py
        models.py
        output.py
        service.py
        validation.py
        operations/
    shared/python/faye_workspace/
        __init__.py
        codex_setup.py
        locking.py
        runtime.py
        sessions.py
        storage.py
    tools/
        CODEX_SETUP.md
        PYTHON_RUNTIME.md
        requirements.lock
        runtime_bootstrap.py
        python_runtime_probe.py
        run_python.ps1
        run_python.sh
        setup_codex.py
        image_editor.py
    skills/faye-image-artifact-audit/
        SKILL.md
        agents/openai.yaml
        references/
            assessor-protocol.md
            audit-framework.md
            objects-and-built-scenes.md
            optics-materials-and-environment.md
            parent-handoff.md
            people-and-creatures.md
            reporting.md
            reporting-modes/
            styles-prompts-and-series.md
            text-products-and-interfaces.md
    skills/faye-image-age-rating/
        SKILL.md
        agents/openai.yaml
        references/age-rating-catalog.json
        references/age-rating-request.schema.json
        references/age-rating-result.schema.json
        references/age-rating-systems.md
        references/assessor-protocol.md
        references/structured-rating-contract.md
        scripts/validate_age_rating_contract.py
        scripts/preflight_age_rating_images.py
        scripts/faye_age_rating/
    skills/faye-image-format-converter/
        SKILL.md
        agents/openai.yaml
        scripts/convert_image.py
    skills/simple-paint-n-annotation/
        SKILL.md
        agents/openai.yaml
        references/editor-contract.md
```

</details>

For Codex project setup, use [the setup command](tools/CODEX_SETUP.md) to prepare the isolated runtime and register references to all three canonical packaged agents. Run preparation in an ordinary terminal, then open the project as trusted in Codex and start a new session.

## Licensing

The plugin software and documentation are licensed under the MIT License. See `LICENSE` for the complete terms and the required Semicolon, LLC copyright and permission notice.

The Fayegram name, the Faye Image Utility name, and `assets/icon.png` are identity assets outside the MIT grant. `FAYEGRAM_ASSETS.md` defines the limited permission for authentic package display and unmodified redistribution.

This package license does not claim or change ownership of user prompts, images, local files, generated or edited images, reports, or other inputs and outputs handled or created while using the plugin.

## Choose a skill

**Inspect a generated image.** Use `$faye-image-artifact-audit` to find visible defects and compare the result with your prompt, references, intended use, or delivery requirements. Ask for a focused inspection, a comparison across images, or specific repairs to consider.

**Estimate age ratings.** For this assessment, only an explicit `$faye-image-age-rating` mention may engage the skill. The default JSON includes MPA, PEGI, EIRIN, CERO, and IMDA estimates and their visible causes. Choose specific systems, ask for automatic selection by medium, or request one concise single-line summary after the JSON. Focusing on one cause still leaves the full image in scope for the estimate.

**Convert a file.** Use `$faye-image-format-converter` for JPEG, PNG, WebP, or base64. Input can be a local image, a base64 string, or a data URL. JPEG flattens transparency onto white unless you specify another color. Match the destination suffix to the format and explicitly authorize replacement of existing files. Default outputs go under `.faye/artifacts/faye-image-utility/format-converter/` with unique filenames.

**Draw or edit.** Use `$simple-paint-n-annotation` to create a canvas, add labels, draw arrows and shapes, combine images, crop, resize, rotate, flip, or adjust opacity. Give exact positions or dimensions where they matter. Existing files are replaced only with your explicit authorization.

Existing images preserve their source container unless the request specifies a PNG, JPEG, or WebP destination; new canvases default to PNG. Omitted output paths write under `.faye/artifacts/faye-image-utility/image-editor/` and auto-suffix to avoid collisions. PNG and WebP preserve alpha; JPEG flattens alpha onto a configurable background. Animated inputs, PDFs, document markup, unsupported formats, and semantic or generative edits fail clearly.

All decoded working pixels use sRGB. Valid source profiles are converted to sRGB, EXIF orientation is baked into the pixels, and PNG, JPEG, and WebP outputs embed an sRGB profile. Valid source DPI is retained for PNG and JPEG; WebP omits it. EXIF, GPS, XMP, comments, and other ancillary source metadata are not copied to outputs.

## How To Use

Invoke the skill that matches the requested image workflow:

```text
Use $faye-image-artifact-audit to inspect this image for visible artifacts and prompt conformance.
Use $faye-image-age-rating to estimate this image's age ratings across all supported systems and return visible causes as JSON.
Use $faye-image-format-converter to convert this image to WebP.
Use $simple-paint-n-annotation to add clear labels and arrows to this image.
```

Use local file paths or attached images when the runtime supports attachments. For artifact audits, provide the original prompt, intended use, visual style, reference image, explicit delivery requirements, or specific concern when available. For age-rating estimates, provide the available request context. For conversion and paint tasks, provide explicit input and output paths when the output location matters.

## Runtime Requirements

The installed plugin requires its bundled agents. If a required agent is unavailable, the skill stops and identifies the missing role. See [Codex project setup](tools/CODEX_SETUP.md) to prepare the runtime and register agents.

Conversion, editing, and structured age-rating checks require Python 3.10 or newer with venv and ensurepip. Setup installs a locked Pillow build with LittleCMS2 in an isolated project environment. It leaves your system Python intact. Set `FAYE_WORKSPACE_ROOT` to the active project. Use `FAYE_PYTHON` to select a particular interpreter.

Conversion and local rating checks accept images up to 256 MiB, 128 million decoded pixels, and 32,768 pixels per edge. Structured rating input is limited to 8 MiB. See [Python runtime help](tools/PYTHON_RUNTIME.md) for platform commands and troubleshooting.

## Boundaries

Age ratings are estimates. They do not provide official classification, certification, moderation, legal advice, or viewer age verification. Validation checks the format and consistency of the report. Visual judgments can still be wrong.

Editing works on static PNG, JPEG, and WebP images. Animated images, PDF annotation, image generation, semantic photo editing, metadata editing, and safety moderation are outside the current plugin scope.

## Current Bundled Agents

`faye_image_assessor` is the shared read-only visual assessment subagent used by `$faye-image-artifact-audit` and `$faye-image-age-rating`. Codex agents inherit parent permissions. The assessor must never write files or run Python, even with broader access. The parent owns preparation, validation, and rendering.

`faye_image_painter` needs write access for requested edits and verifies the saved image.

`image_processor` needs write access for conversion and verifies the saved image or base64 output.

## Validation

From the marketplace repository root, run:

```powershell
npm run validate
```

This checks the distributed package structure, skill and agent metadata, registry alignment, managed-file integrity, licensing boundaries, and forbidden artifacts. Use the setup checks above to verify your local runtime.

## Workspace storage update

Managed files use `.faye/` under the explicitly selected project. Read `references/workspace-storage.md` for lazy Git protection, persistent versus temporary storage, and seven-day cleanup on next use without scheduling. Legacy `faye/` content is not migrated or removed.
