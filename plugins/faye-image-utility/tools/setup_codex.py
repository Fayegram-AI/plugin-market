#!/usr/bin/env python3
"""Explicit project registration after the shared launcher prepares the runtime."""

import argparse
import json
from pathlib import Path
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "shared/python"))

from faye_workspace.codex_setup import register_agents
from faye_workspace.runtime import RuntimeSetupError
from faye_workspace.storage import WorkspaceError, workspace_from_environment


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="Register packaged roles in the selected project's .codex/config.toml.")
    arguments = parser.parse_args()
    try:
        result = register_agents(workspace_from_environment(), apply=arguments.apply)
    except (RuntimeSetupError, WorkspaceError, OSError, ValueError) as exc:
        error = {
            "code": getattr(exc, "code", "codex_setup_failed"),
            "message": str(exc) if isinstance(exc, (RuntimeSetupError, WorkspaceError)) else "Project configuration could not be read or written.",
            "installInstructions": getattr(exc, "instructions", ["Run project setup in an ordinary terminal, resolve configuration conflicts, and retry."]),
        }
        print(json.dumps({"status": "error", "error": error}), file=sys.stderr)
        return 25
    print(json.dumps(result))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
