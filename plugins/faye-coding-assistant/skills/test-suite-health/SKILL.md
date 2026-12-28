---
name: test-suite-health
description: Use to assess suite-wide test cost, flakiness, overlap, isolation, or maintainability, including before authorized remediation; not for failure diagnosis, test-code correctness, change verification, or source-file token estimation. Assessment does not edit.
---

# Test Suite Health

## Steps

1. Define the requested suite, package, or test boundary and the health concern.
2. Match existing CI records and timing reports to the revision, runner, configuration and test selection. Separate comparable measurements from static indicators and inference.
3. Apply the relevant checks below. Prioritize findings by observed impact and state what would confirm an uncertain explanation.

## Interpreting evidence

- **Stability:** compare first attempts across comparable runs and report retries separately. A passing retry can mask a failure. Check whether failures cluster around an unavailable dependency, worker loss or setup error before attributing them to a test. One retry alone cannot establish the cause.
- **Cost:** compare elapsed time with worker timelines. Separate queueing, setup, test bodies, retries and teardown where recorded. Concurrent durations overlap. Identify the slowest dependent work before projecting wall-time savings.
- **Isolation:** compare the same test alone, after different predecessors and under parallel execution. Trace shared files, ports, clocks or mutable fixtures. If the evidence is inconclusive, propose a controlled comparison changing only order or concurrency.
- **Overlap and maintenance:** compare inputs, exercised boundaries, assertions and the regressions each test would catch. Shared setup can justify fixture reuse while distinct failure modes still need separate coverage. Consolidate only if the retained checks catch every material failure and preserve isolation.

## Rules

- Use existing evidence first. Do not launch a broad or known-costly suite only to produce timings or statistics. When evidence is missing, propose the smallest useful measurement and state the limitation.
- Do not infer redundancy from similar filenames, test names, or file size alone. Preserve distinct failure coverage even when reducing runtime is the goal.
- Root-cause diagnosis of a specific failure or slowdown belongs to `$repository-debugging`. A suite-wide assessment stays here even when the suite runs through one command.
- Test or manual-QA selection for one repository change belongs to `$verification-planning`. Correctness review of named test code belongs to `$code-review`.
- Test-file size and approximate token footprint belong to the explicit `$source-file-token-estimation` skill.
- Do not create, modify, delete, or weaken tests, fixtures, helpers, snapshots, or configuration during the assessment. When the same request authorizes remediation, establish the supported findings first. The parent may then continue in the same turn through bounded `$repository-implementation`, or `$repository-debugging` when a concrete failure still needs root-cause diagnosis, without an artificial checkpoint or repeated approval. This skill does not automatically invoke either workflow.
- Do not enter remediation when there are no actionable findings or the concern remains an unconfirmed inference. Stop after the assessment when it is the only requested outcome or the user asks to approve remediation first.

## Optional Delegation

Use a bundled agent only when the user requests delegation or a cleanly bounded slice has a material benefit by reducing parent context, enabling useful parallel work, or adding independent review. Otherwise complete the workflow in the parent.

Use `faye_coding_analyst` in `test_health` mode only for a bounded read-only suite slice. If it is unavailable, perform the assessment in the parent.

## Output

```text
Findings:
- [impact] issue: measured or inferred evidence

Recommendations:
- bounded consolidation, measurement, or remediation recommendation

Evidence gaps:
- missing evidence or none
```
