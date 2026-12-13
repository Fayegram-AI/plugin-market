# Set up Faye plugins

Choose your app, install the plugins you need, and start using their skills.

Marketplace: `faye-plugin-market` · [Setup data](setup.json) · [Plugin manifest](manifest.json)

Repository: https://github.com/Fayegram-AI/plugin-market.git

## Available plugins

- **Faye Coding Assistant**: `faye-coding-assistant`, version `0.1.0-beta.7`. Skills: `code-review`, `codebase-exploration`, `coding-goal-guardrails`, `coding-handoff`, `phase-implementation-review`, `reconcile-repository-docs`, `refactor-planning`, `report-coding-goal-progress`, `repository-change-planning`, `repository-debugging`, `repository-implementation`, `source-file-token-estimation`, `test-suite-health`, `verification-planning`.
- **Faye Image Utility**: `faye-image-utility`, version `0.1.0-beta.7`. Skills: `faye-image-age-rating`, `faye-image-artifact-audit`, `faye-image-format-converter`, `simple-paint-n-annotation`.
- **Faye UI System Engineer**: `faye-ui-system-engineer`, version `0.1.0-beta.6`. Skills: `ui-inspection`, `ui-system-architecture`, `ui-system-implementation`, `ui-system-review`, `ui-visual-design`.

## Instructions for agents

- Confirm the app, interface, source, and requested plugins. Reuse existing authorization and ask only for missing choices.
- Use the registry, setup.json, and manifest.json from the same checkout for the marketplace ID, source, plugin versions, and skills.
- Start with read-only checks of registered sources and installed plugins. Reuse matching installations and explain conflicts before replacing anything.
- Install only requested plugins. Ask before switching methods. Use the command for the user's shell, with the listed automation flags. Enter slash commands inside the app.
- Use the app's sign-in flow. Never request credentials in chat or bypass trust prompts.
- Preserve unrelated settings and working installations. Do not clear caches, rewrite global configuration, or weaken permissions.
- Check the installed plugin ID, version, enabled state where shown, and skill discovery in a fresh session. Run a skill only with the user's permission.
- Report what you installed or reused, what each check showed, and any action the user needs to take.

## Codex

- [Desktop app / Git repository](setup/codex/app/git.md)
- [Desktop app / Local copy](setup/codex/app/local.md)
- [Terminal / Git repository](setup/codex/terminal/git.md)
- [Terminal / Local copy](setup/codex/terminal/local.md)

## Grok Build

- [Terminal / Git repository](setup/grok/terminal/git.md)
- [Terminal / Local copy](setup/grok/terminal/local.md)

## Antigravity

- [App / Git repository](setup/antigravity/app/git.md)
- [App / Local copy](setup/antigravity/app/local.md)
- [IDE / Git repository](setup/antigravity/ide/git.md)
- [IDE / Local copy](setup/antigravity/ide/local.md)
- [Terminal / Git repository](setup/antigravity/terminal/git.md)
- [Terminal / Local copy](setup/antigravity/terminal/local.md)
