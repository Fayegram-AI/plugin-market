# Reporter Handoff

Send `faye_goal_reporter` one snapshot. Use `milestone` for ongoing work and `completion` only after acceptance. Include the requested focus in `requested`, especially position or usage questions. Omit absent optional details.

## Managed goal

Use exact host fields. A legacy `goal_snapshot` without `source` is valid. For completion supply the same goal's successful result or completed record. Distinguish an unset budget from unavailable data.

```json
{
    "faye_goal_reporter_request": {
        "source": "managed_goal",
        "report_kind": "milestone",
        "requested": ["position"],
        "goal_snapshot": {
            "objective": "Migrate the parser",
            "status": "active",
            "tokens_used": 300,
            "token_budget": "not_set",
            "tokens_remaining": "not_available"
        },
        "checkpoint": {
            "position": {"stage_name": "Adapters", "stage_index": 2, "stage_total": 4},
            "completed": ["Inventory"],
            "remaining": ["Fix fixture"],
            "remaining_high_level": ["Docs", "Consumer migration"],
            "next_checkpoint": "Rerun adapter tests"
        },
        "evidence": {"validation": ["Adapter tests failed on a fixture"]}
    }
}
```

## Confirmed Persistent task

Pass task-specific usage only when known. Missing goal data cannot establish this mode.

```json
{
    "faye_goal_reporter_request": {
        "source": "persistent_task",
        "report_kind": "completion",
        "requested": ["budget"],
        "task_snapshot": {
            "objective": "Move the parser",
            "progress": "Parser moved and callers updated",
            "completion_confirmed": true
        },
        "evidence": {"validation": ["All parser fixtures passed"]}
    }
}
```

For either source include relevant scope, done condition, stage order, changes, Git state, risks and parent alignment when supplied. Mark requested missing figures unavailable. On `Input inconsistency`, retry once if evidence resolves the conflict. Otherwise surface it.
