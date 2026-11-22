"""Register canonical packaged agents by reference in one project's Codex config.

The explicit setup command is the sole exception to ordinary .faye-only writes.
It owns one checksummed configuration block, never global settings or agent copies.
"""

from __future__ import annotations

import copy
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import uuid

from .locking import file_lock
from .runtime import PLUGIN_ROOT, RuntimeSetupError
from .storage import is_link


ROLE_FILES = {
    "image_processor": "image-processor.toml",
    "faye_image_painter": "faye-image-painter.toml",
    "faye_image_assessor": "faye-image-assessor.toml",
}
BEGIN = "# BEGIN faye-image-utility agents (managed by tools/setup_codex.py)"
END = "# END faye-image-utility agents"


def parse_toml(text):
    """Use stdlib TOML, or ensurepip's parser in the prepared Python 3.10 venv."""

    try:
        import tomllib
    except ImportError:
        try:
            from pip._vendor import tomli as tomllib
        except ImportError as exc:
            raise RuntimeSetupError(
                "codex_toml_parser_missing", "The prepared interpreter has no TOML parser.",
                ["Run setup through tools/run_python.ps1 or tools/run_python.sh; Python 3.11+ includes the parser directly."],
            ) from exc
    try:
        return tomllib.loads(text)
    except ValueError as exc:
        # Parser exceptions can quote configuration values. Do not expose them.
        raise RuntimeSetupError("codex_config_invalid", "A Codex configuration or agent TOML file is invalid; correct it before setup.") from exc


def checked_configuration_path(root, path):
    """Reject links/hardlinks/reparse points before reading or changing config."""

    relative = path.relative_to(root)
    current = root
    for part in relative.parts:
        current = current / part
        if is_link(current):
            raise RuntimeSetupError("codex_config_link", "Project Codex setup cannot traverse links, junctions, or multiply linked files.")
    return path


def agent_entries(plugin_root):
    manifest = json.loads((plugin_root / ".codex-plugin/plugin.json").read_text(encoding="utf-8"))
    if manifest.get("name") != "faye-image-utility":
        raise RuntimeSetupError("codex_package_invalid", "Setup must run from the Faye Image Utility package.")
    entries = {}
    for name, filename in ROLE_FILES.items():
        source = plugin_root / "agents" / filename
        agent = parse_toml(source.read_text(encoding="utf-8"))
        if agent.get("name") != name or not isinstance(agent.get("description"), str):
            raise RuntimeSetupError("codex_agent_invalid", "A packaged agent has an unexpected identity or description.")
        entries[name] = {"description": agent["description"], "config_file": source.as_posix()}
    return entries


def managed_block(entries):
    lines = []
    for name, values in entries.items():
        lines.append(f"[agents.{name}]")
        lines.extend(key + " = " + json.dumps(value, ensure_ascii=False) for key, value in values.items())
        lines.append("")
    payload = "\n".join(lines) + "\n"
    checksum = hashlib.sha256(payload.encode("utf-8")).hexdigest()
    return BEGIN + "\n# SHA256 " + checksum + "\n" + payload + END + "\n"


def remove_managed_block(text):
    starts = list(re.finditer("(?m)^" + re.escape(BEGIN) + r"\r?$", text))
    ends = list(re.finditer("(?m)^" + re.escape(END) + r"\r?$", text))
    if not starts and not ends:
        return text, False
    if len(starts) != 1 or len(ends) != 1 or ends[0].start() < starts[0].end():
        raise RuntimeSetupError("codex_config_conflict", "The managed agent block is incomplete or duplicated; resolve it explicitly.")
    end = ends[0].end()
    if text[end:end + 1] == "\n":
        end += 1
    block = text[starts[0].start():end].replace("\r\n", "\n")
    lines = block.splitlines(keepends=True)
    payload = "".join(lines[2:-1])
    checksum = hashlib.sha256(payload.encode("utf-8")).hexdigest()
    if len(lines) < 4 or lines[1].strip() != "# SHA256 " + checksum:
        raise RuntimeSetupError("codex_config_conflict", "The managed agent block was edited; setup will preserve it until the conflict is resolved.")
    parsed = parse_toml(payload)
    roles = parsed.get("agents", {})
    if set(parsed) != {"agents"} or not isinstance(roles, dict) or set(roles) != set(ROLE_FILES) or any(
        not isinstance(values, dict) or set(values) != {"description", "config_file"} for values in roles.values()
    ):
        raise RuntimeSetupError("codex_config_conflict", "The managed block contains settings outside its ownership.")
    return text[:starts[0].start()] + text[end:], True


def without_registered_roles(value):
    value = copy.deepcopy(value)
    agents = value.get("agents")
    if isinstance(agents, dict):
        for role in ROLE_FILES:
            agents.pop(role, None)
        if not agents:
            value.pop("agents", None)
    return value


def reject_standalone_conflicts(root):
    folder = checked_configuration_path(root, root / ".codex/agents")
    if not folder.exists():
        return
    for source in folder.glob("*.toml"):
        checked_configuration_path(root, source)
        if parse_toml(source.read_text(encoding="utf-8-sig")).get("name") in ROLE_FILES:
            raise RuntimeSetupError(
                "codex_agent_conflict", "A standalone project agent already uses an Image Utility role name.",
                ["Resolve the existing role explicitly before registering this package; setup does not delete or replace standalone agents."],
            )


def register_agents(workspace, *, apply=False, plugin_root=PLUGIN_ROOT):
    """Plan or apply a preserved, idempotent project configuration update."""

    root = workspace.root
    if root == Path.home().resolve() or root.name == ".codex":
        raise RuntimeSetupError("codex_global_scope_forbidden", "Select a project directory; this command does not configure a global Codex home.")
    destination = root / ".codex/config.toml"
    lock = workspace.directory("cache", "faye-image-utility") / ".codex-setup.lock"
    with file_lock(lock):
        checked_configuration_path(root, destination)
        reject_standalone_conflicts(root)
        original = destination.read_bytes() if destination.exists() else b""
        bom = b"\xef\xbb\xbf" if original.startswith(b"\xef\xbb\xbf") else b""
        text = original[len(bom):].decode("utf-8")
        existing = parse_toml(text)
        remaining, owned = remove_managed_block(text)
        remaining_values = parse_toml(remaining)
        agents = remaining_values.get("agents", {})
        if not isinstance(agents, dict) or any(name in agents for name in ROLE_FILES):
            raise RuntimeSetupError("codex_agent_conflict", "Existing project configuration owns an Image Utility role; setup will not overwrite it.")
        if agents.get("enabled") is False:
            raise RuntimeSetupError("codex_agents_disabled", "Agents are disabled in this project; enable them through Codex before registration.")
        if owned and without_registered_roles(existing) != without_registered_roles(remaining_values):
            raise RuntimeSetupError("codex_config_conflict", "Removing the managed block would change other TOML settings; resolve their placement explicitly.")
        entries = agent_entries(plugin_root.resolve())
        newline = "\r\n" if "\r\n" in text else "\n"
        separator = "" if not remaining or remaining.endswith("\n") else newline
        proposed = remaining + separator + managed_block(entries).replace("\n", newline)
        if without_registered_roles(parse_toml(proposed)) != without_registered_roles(remaining_values):
            raise RuntimeSetupError("codex_config_conflict", "The proposed registration would change unrelated settings.")
        content = bom + proposed.encode("utf-8")
        changed = content != original
        if apply and changed:
            folder = checked_configuration_path(root, destination.parent)
            folder.mkdir(exist_ok=True)
            temporary = folder / (".config-" + uuid.uuid4().hex + ".tmp")
            try:
                with temporary.open("xb") as stream:
                    stream.write(content)
                if destination.exists():
                    os.chmod(temporary, stat.S_IMODE(destination.stat().st_mode))
                checked_configuration_path(root, destination)
                current = destination.read_bytes() if destination.exists() else b""
                if current != original:
                    raise RuntimeSetupError("codex_config_conflict", "Project configuration changed during setup; retry after resolving concurrent edits.")
                os.replace(temporary, destination)
            finally:
                temporary.unlink(missing_ok=True)
        return {
            "status": "ok", "mode": "applied" if apply else "plan", "changed": changed,
            "configuration": str(destination), "roles": list(entries),
            "nextStep": "Open this project as trusted in Codex and start a new session. Rerun setup after a plugin update changes its installed path.",
        }
