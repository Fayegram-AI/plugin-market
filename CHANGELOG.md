# Changelog

Changes to the plugins and installation guides.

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
