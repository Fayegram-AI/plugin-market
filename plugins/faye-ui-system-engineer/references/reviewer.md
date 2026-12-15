# Optional UI Reviewer

The bundled `agents/ui-reviewer.toml` defines `ui_reviewer`, an independent read-only reviewer. Use it only when a second assessment adds value and delegation is available and authorized. Ordinary design and implementation do not require it.

## Activation

The package includes a definition, not a promise of automatic plugin-agent discovery. To opt in, place a copy of the bundled TOML in the consuming project's `.codex/agents/ui-reviewer.toml`, following that project's configuration authority. Do not overwrite an existing role. Start a session that loads that project and confirm `ui_reviewer` is available before requesting it. No global configuration change or particular model is required.

If the host cannot select custom agent types, skip delegation and complete the requested assessment in the parent. State that the independent role was not used.

## Handoff

Give the reviewer the task and acceptance criteria, bounded source paths or actual captures, relevant constraints, and evidence provenance. Do not seed the desired verdict or substitute an implementation summary for the raw material. If helpful, provide absolute paths to the package's relevant references.

For visual judgment, supply the intended language or specification and [visual language](visual-language.md). For rendered inspection, supply [inspection workflow](inspection-workflow.md) and [UI usability](ui-usability.md). For shared token, theme, variant, or density concerns, supply [visual foundations](visual-foundations.md) and the affected consumers. For browser interaction or rendering concerns, supply [web platform](web-platform.md) and the available source/live evidence. For source contracts, supply the relevant architecture/state/API guidance and [audit workflow](audit-workflow.md). Do not load every lens for every request.

The assessment should explain how a finding affects the intended use or experience, identify a supported cause or explicit hypothesis, propose a bounded correction, and name a recheck. Preserve achieved qualities and require evidence of a recorded or exercised sequence for temporal claims. Keep preferences distinct from defects and assess the result against its intent. A simple local UI need not become a shared system.

For a recording, supply its provenance, relevant interval and available channels. Confirm the reviewer can access the evidence. If only frames are available, keep the review to depicted states. The parent retains responsibility for any missing temporal or audio assessment.

The parent controls browsers, capture storage, source changes, and final acceptance. The reviewer may inspect supplied source, images and recordings, but may not drive the browser, write files, install dependencies, or delegate. Codex agents inherit parent permissions. These restrictions apply even when the host allows broader access.

Return supported findings with locations, evidence, impact, and uncertainty, or state that no actionable issue was found within the inspected scope. The parent checks findings against the evidence before taking an authorized action.
