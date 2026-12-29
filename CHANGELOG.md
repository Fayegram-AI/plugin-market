# Changelog

Changes to the plugins and installation guides.

## 2026-12-29

### Faye Image Utility 0.1.0-beta.7

- In Codex, you can use all four skills without locating the plugin folder or registering agents for each project. Image audits and rating estimates still need a separate agent to review the image.
- If Codex needs permission to prepare the image tools, it can ask before retrying setup. Your edit or conversion runs only after setup succeeds.
- If a Windows app shortcut fails to start Python, Image Utility looks for another working installation.

## 2026-12-28

The marketplace README separates registering the marketplace, installing a plugin and preparing a project to use its skills.

### Faye Coding Assistant 0.1.0-beta.7

- Reviews and verification plans explain which gaps in test coverage block acceptance and what check would resolve each one.
- Test suite assessments distinguish a passing retry from a reliable first run and check which failures each test catches before recommending consolidation.
- Refactor plans identify when callers can migrate together, when to keep the old interface and how to verify rollback.
- Handoffs follow your template and distinguish observed results from possible causes.
- The Markdown checker reports a missing image and a broken link separately, even when a linked image spans multiple lines on Windows.
- Token reports rank files by estimated token count and recommend a split only when it could save tokens after overhead.

### Faye Image Utility 0.1.0-beta.7

- On Windows, simultaneous image tasks can share a new project without a permission error when creating the workspace lock.
- Filled rectangles use the requested dimensions without an automatic border. Set `stroke` or `strokeWidth` to draw one inside the box.
- Targeted audits report each requested area separately, even when a preview lacks detail. Supply the original file or its measurements to verify exact dimensions.
- The converter checks the format, dimensions and any Base64 framing before writing, then verifies the saved bytes.
- The conversion skill stops if you request a byte-for-byte copy. It re-encodes the image even with `--raw-base64`.
- If one rating system needs more evidence, its estimate stays null and the report explains why. Estimates supported by the image remain available.
- If you call the rating script directly, [pass the saved `resolve` output as `resolution` to both `result` and `render`](plugins/faye-image-utility/skills/faye-image-age-rating/references/structured-rating-contract.md#updating-direct-cli-calls). The script checks the original medium and rating systems.

### Faye UI System Engineer 0.1.0-beta.6

- The scanner recognizes more CSS rules that hide the default outline. When it flags a control, tab to it and check whether focus is visible.
- CSS checks recognize `!important` even when spaces or comments separate the `!` from `important`.

## 2026-12-15

### Faye Coding Assistant 0.1.0-beta.7

- Debugging can compare a recorded symptom with logs. If a check is blocked, the assistant continues independent work and reports which checks could not run.
- Handoffs and documentation distinguish public guidance, internal follow-up and verified deployment status.

### Faye UI System Engineer 0.1.0-beta.6

- Use a recording to inspect a brief layout defect or describe how an interaction should feel. Findings distinguish captured events from live checks.
- Motion checks cover intermediate states, interruption, reversal and reduced motion. Sound and timing assessments depend on the available tracks.

## 2026-12-13

### Faye Coding Assistant 0.1.0-beta.7

- When you start or resume a multi-step task in Persistent mode, use Coding Goal Guardrails to set the scope, Git permissions, and completion checks.
- Ask for a progress report without creating a separate coding goal. See completed work, check results, and remaining stages when available.
- Reports distinguish an unset token budget from unavailable usage data. They use only task-specific figures.

### Faye Image Utility 0.1.0-beta.7

- The guides explain which permissions you need to register agents and save images, how to choose an output format, and when to allow overwriting a file.

### Faye UI System Engineer 0.1.0-beta.6

- The guide explains what the optional reviewer can assess from code and screenshots and when to test an interaction in the running app.

### Installation guides

- Find setup instructions for your app and choose a Git repository or a local copy as the source.

## 2026-12-03

### Faye Coding Assistant 0.1.0-beta.7

- Code Review checks existing test coverage. Ask for a verification plan if you also want recommendations for additional checks.
- Markdown link checks continue when a file moves during a scan. Token estimates account for overhead on the final partial chunk.
- The optional goal reporter uses `gpt-6-luna` with `xhigh` reasoning effort.

### Faye Image Utility 0.1.0-beta.7

- PNG conversion and editing preserve transparent pixels in grayscale and RGB images when the output format supports transparency. Resizing to fit keeps very thin images visible.
- The converter accepts long base64 strings and data URLs. Image Age Rating preserves Unicode labels and summaries in Windows PowerShell and checks local files while keeping attachments in the assessment.
- If runtime setup times out, it stops the installer and its child processes so they release files before you retry.

### Faye UI System Engineer 0.1.0-beta.6

- UI reviews flag literal spacing, font sizes, and corner radii, including fallback values. Unit names inside design tokens such as `var(--body-16px)` no longer trigger a warning.
- The scanner recognizes positive `tabindex` values in bound attributes and includes peer and optional dependencies when identifying UI libraries.

## 2026-11-21

### Faye Image Utility 0.1.0-beta.7

- Set up the image runtime and register Codex agents for a project on Windows, macOS, or Linux. Setup preserves existing project settings and identifies the step to retry if installation fails.

## 2026-11-18

### Faye Coding Assistant 0.1.0-beta.7

- Reviews and fixes follow the project boundaries you specify, including in repositories with several applications. Implementation runs required checks and explains any it could not run.

## 2026-11-09

### Faye UI System Engineer 0.1.0-beta.6

- Design recommendations now explain how visual choices support the user's task. Inspection distinguishes what a screenshot shows from interactions that were tested.

## 2026-10-25

### Faye UI System Engineer 0.1.0-beta.5

- UI reviews cover visual hierarchy, keyboard focus, and whether feedback accurately reflects the application's state.

## 2026-10-01

### Installation guides

- Choose your app, interface, and installation method. The guides cover registration, plugin selection, verification, and troubleshooting, with PowerShell and Bash examples.
- Codex and Grok users can register the marketplace from a Git URL or a local copy.
