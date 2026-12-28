---
name: source-file-token-estimation
description: Use only when explicitly requested to estimate the token footprint of large repository source files or compare line-chunk splits. This read-only workflow does not measure actual Codex usage.
---

# Source File Token Estimation

Run the bundled Node.js report against the requested repository or subdirectory. By default it writes Markdown to stdout. Only the parent may save a report to an explicit user-provided destination.

```text
node <skill-root>/scripts/source-file-token-estimate.mjs --root <repo-root>
node <skill-root>/scripts/workspace-file-inventory.mjs --root <repo-root> --json
```

Both commands use `--min-kb` as an exclusive size threshold in KiB (default `20`). The report accepts positive integer line counts in `--chunk-sizes`, deduplicates them, and sorts them ascending. The defaults are `200,300,400,500,700`. Report the discovery method and exclusions. Git discovery includes tracked and non-ignored untracked files. The fallback uses built-in exclusions.

## Report

- Give overall totals, totals by package and category (production, test, debug), and a relative-path inventory sorted by package, category, then descending file size. Include size, line count, and estimated tokens.
- Estimate full-file tokens with the rough `bytes / 4` proxy. At uniform token density, the lower bound touches the shortest chunk per split file. The weighted scenario touches the largest one, two, or three available chunks with weights of 55%, 30%, and 15%. Add 45 tokens per touched chunk of a split file. Unsplit files retain their full-file estimate.
- Limit advice to qualifying categories. If no files qualify, report insufficient evidence. For production and test files reaching 80 KiB or 1,500 lines, consider splitting only when a requested chunk size shows positive weighted savings at report precision. Name the best scenario. Repeated loading can justify investigation but cannot establish savings.
- Explain split or deferral choices for solo and team use. Package boundaries are inferred. Estimates exclude billing, time and runtime performance.

## Optional delegation

For large scans, delegate non-overlapping slices to the bundled read-only `source_file_token_estimator` in `agents/source-file-token-estimator.toml` (plugin-relative). Honor explicit model or reasoning choices and report if unavailable. The agent returns facts to the parent for synthesis. Run the scripts in the parent when delegation adds little or the agent is unavailable.

## Saving a report

Pass the user's path to `--output`. Relative destinations resolve from the command's working directory. For output under the active project's `.faye/`, read the [workspace storage guide](../../references/workspace-storage.md) and set `FAYE_WORKSPACE_ROOT` to that project's absolute root. The scan root may be a smaller directory. Stdout and ordinary explicit destinations require no managed setup.
