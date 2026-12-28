# Faye Coding Assistant

Faye Coding Assistant helps you understand a repository, plan and implement changes, review code, and track multi-step coding work.

## Identity

- Stable plugin ID: `faye-coding-assistant`
- Display name: `Faye Coding Assistant`
- Version: `0.1.0-beta.7`
- Publisher: [Fayegram](https://fayegram.com)
- Publishing team: `Fayegram`
- Legal owner: `Semicolon, LLC`
- Website: [Faye Plugin Market](https://plugin-market.fayegram.com)
- Repository: [plugin-market](https://github.com/Fayegram-AI/plugin-market)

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
    agents/faye-coding-analyst.toml
    agents/faye-coding-assistant.toml
    agents/faye-goal-fresh-review.toml
    agents/faye-goal-reporter.toml
    agents/source-file-token-estimator.toml
    assets/icon.png
    references/review-contract.md
    references/task-scope.md
    references/test-gaps.md
    references/workspace-storage.md
    scripts/lib/git-file-discovery.mjs
    scripts/lib/repository-paths.mjs
    scripts/lib/workspace-storage.mjs
    skills/coding-goal-guardrails/
        SKILL.md
        agents/openai.yaml
        references/anti-overlap.md
        references/git-handling-policy.md
        references/goal-ledger-template.md
        references/handoff-template.md
        references/subagent-routing.md
    skills/code-review/
        SKILL.md
        agents/openai.yaml
    skills/phase-implementation-review/
        SKILL.md
        agents/openai.yaml
    skills/codebase-exploration/
        SKILL.md
        agents/openai.yaml
    skills/repository-change-planning/
        SKILL.md
        agents/openai.yaml
    skills/coding-handoff/
        SKILL.md
        agents/openai.yaml
    skills/refactor-planning/
        SKILL.md
        agents/openai.yaml
    skills/repository-debugging/
        SKILL.md
        agents/openai.yaml
    skills/repository-implementation/
        SKILL.md
        agents/openai.yaml
    skills/verification-planning/
        SKILL.md
        agents/openai.yaml
    skills/test-suite-health/
        SKILL.md
        agents/openai.yaml
    skills/report-coding-goal-progress/
        SKILL.md
        agents/openai.yaml
        references/reporter-handoff.md
    skills/reconcile-repository-docs/
        SKILL.md
        agents/openai.yaml
        scripts/check-document-references.mjs
        scripts/lib/document-discovery.mjs
        scripts/lib/markdown-references.mjs
        scripts/lib/reference-validation.mjs
    skills/source-file-token-estimation/
        SKILL.md
        agents/openai.yaml
        scripts/lib/analysis-options.mjs
        scripts/common-workspace-analysis.mjs
        scripts/lib/workspace-discovery.mjs
        scripts/source-file-token-estimate.mjs
        scripts/workspace-file-inventory.mjs
```

</details>

Keep the plugin folder intact. Its scripts share helpers in `scripts/lib/` and use only Node.js built-ins.

## Included Skills

| When you want to… | Use |
| --- | --- |
| Trace a request or find who owns a module | `$codebase-exploration` |
| Plan a feature or revise an existing plan | `$repository-change-planning` |
| Make a change or carry out an accepted plan | `$repository-implementation` |
| Diagnose a failure and fix it when requested | `$repository-debugging` |
| Check a diff, file, or subsystem for defects | `$code-review` |
| Review one phase or the cumulative work in a phased plan | `$phase-implementation-review` |
| Plan a refactor or decide how to migrate callers safely | `$refactor-planning` |
| Choose tests and manual checks before running them | `$verification-planning` |
| Assess test suite reliability, speed, or coverage overlap | `$test-suite-health` |
| Draft a pull request description or hand off work to another session | `$coding-handoff` |

If a change crosses project boundaries, [task scope](references/task-scope.md) explains how review, implementation, and debugging handle shared dependencies and ambiguous requests.

You can ask for a review alone or ask for fixes in the same request. If you want to see the findings before deciding on fixes, say so. Reviews and verification plans use the same [criteria for test gaps](references/test-gaps.md) to explain which gaps block acceptance and which can wait.

For intermittent failures, supply any relevant recording alongside traces. Debugging can use visible or audible events to narrow possible causes. During implementation, independent authorized work continues when one step is blocked. The result distinguishes completed changes from verified acceptance.

Specify the audience for a handoff or documentation pass. A public description can focus on the change and material limitations, while a continuation handoff can retain useful failed attempts and the next safe action.

For a phased plan, each phase identifies the deliverable, affected area, and how to check the result.

Use `faye_coding_analyst` for read-only analysis and `faye_coding_assistant` for explicitly authorized changes. Codex agents inherit parent permissions. Read-only roles describe what an agent may do, without guaranteeing a separate sandbox. If an optional agent is unavailable, the parent can handle the work directly.

### Long-running coding work

`$coding-goal-guardrails` sets scope, completion checks, and Git boundaries when you start or explicitly resume a managed coding goal or a multi-step Persistent coding task. You can also request guardrails directly. The optional `faye_goal_fresh_review` checks risky changes or gaps in evidence before the parent decides whether the work is complete.

Ask `$report-coding-goal-progress` for a milestone or completion report. Managed goals use the host's recorded status and usage. For a confirmed multi-step Persistent task, you can get progress and check results without a goal record. Ask where you are in the plan to see the remaining stages in order. Simple reports stay in the parent. The optional `faye_goal_reporter` can organize a detailed report and flag conflicting facts.

### Documentation and source files

Use `$reconcile-repository-docs` to update guidance across a repository, archive completed records, and repair links after moving documents. Its optional Markdown checker verifies local file references. Specify whether to commit the changes.

Request `$source-file-token-estimation` explicitly to find large source files and compare possible line splits. It estimates tokens from file size using `bytes / 4`. Actual usage and cost can differ. The optional `source_file_token_estimator` only reads files. To save a report, specify a destination.

## Licensing

The plugin software and documentation are licensed under the MIT License. See `LICENSE` for the complete terms and the required Semicolon, LLC copyright and permission notice.

The Fayegram name, the Faye Coding Assistant name, and `assets/icon.png` are identity assets outside the MIT grant. `FAYEGRAM_ASSETS.md` defines the limited permission for authentic package display and unmodified redistribution.

This package license does not claim or change ownership of user prompts, repositories, source files, generated files, reports, or other inputs and outputs handled or created while using the plugin.

## Validation

From the marketplace repository root, run:

```powershell
npm run validate
```

This checks the distributed package structure, skill and agent metadata, registry alignment, managed-file integrity, licensing boundaries, and forbidden artifacts. Run the checks relevant to your own project separately.

## Workspace storage

Managed files use `.faye/` under the explicitly selected project. Read `references/workspace-storage.md` for lazy Git protection, persistent versus temporary storage, and seven-day cleanup on next use without scheduling. Legacy `faye/` content is not migrated or removed.
