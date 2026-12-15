---
name: reconcile-repository-docs
description: Use to reconcile repository-wide documentation with current repository state, typically after development or before release; not for incidental docs work or a bounded document edit. It may update docs within scope.
---

# Reconcile Repository Docs

Limit edits to documentation and necessary discovery metadata. Inspect source for evidence without changing behavior. Read applicable `AGENTS.md` and equivalent instructions. Edit them only for requested instruction alignment when a lasting rule is missing or stale. Exclude temporary status and one-off details.

## Establish the facts

Start from the accepted changes, then check affected entry points, indexes and status records. Follow user direction and accepted project decisions. Keep the inventory internal unless requested. For small repositories, inspect and update directly.

Match each claim to its audience, owner and evidence.

- **Public guidance** — Describe supported behavior, prerequisites, user actions and material limitations for the documented version. Omit private paths, tickets, approvals and rollout discussions.
- **Developer guidance** — Verify setup, interfaces and checks against current manifests, configuration and source.
- **Operational records** — Keep target-specific status, receipts and blockers here. A candidate build can establish implementation. A live claim requires evidence for the deployed revision.
- **Dated records** — Preserve what was known at the time. Resolve conflicts by comparing dates, versions and targets. Qualify unsupported current claims, flag unresolved decisions to the owner and continue independent corrections.

## Update and organize

- Retain accurate material, correct stale claims and document missing behavior. Keep active work with its owner. Archive completed work under existing conventions. If historical placement is unclear, label it in place. Remove obsolete material only if recoverable and of no continuing value.
- Use the user's exact destination or follow the repository taxonomy. If active development material needs a home, use `development/` under the existing documentation root. Avoid parallel roots or renaming `doc/` to `docs/` for convention alone.
- Preserve file history where practical. Repair affected indexes, relative links and discovery metadata. For generated docs, update the source or generator when authorized. Otherwise report the mismatch and leave the output untouched.

## Verify and report

Search for stale paths, names, versions and conflicting claims. Use relevant existing schema, generated-content and repository checks. Prefer an existing repository Markdown or link validator. If coverage is missing, use the bundled checker only when the reconciliation includes repository-wide reference integrity or documentation moves or renames. Do not run it for every bounded documentation edit.

```text
node <skill-root>/scripts/check-document-references.mjs --root <repo-root>
```

Add `--target <repo-relative-path>` to locate inbound links or `--strict` after repairs. The checker reads `.md` and `.mdx` files, prints to stdout and does not edit the repository. It checks local inline links, images and reference definitions. External URLs, anchors, HTML, MDX imports, label usage and full Markdown syntax remain unchecked. Results are reference evidence only. Judge accuracy and archival value separately.

Finish when supported claims agree, authorized moves and removals are resolved, affected references work and relevant checks pass. Report material changes, intentional retentions, unresolved issues and validation results. Create a separate report only on request.

Commit only when asked. Preserve unrelated changes, stage only the documentation pass and necessary metadata, inspect the staged diff and include the commit hash in the report. Pushing requires separate authorization.
