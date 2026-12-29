# Optional agent registration in Codex

For ordinary image work, install Image Utility and start a new Codex session in your project. Codex finds the tools automatically. Conversion and editing can run directly. Audits and rating estimates require a host that can delegate an independent review.

Use the commands below only to make the three bundled agents selectable by name in a trusted project. They update the project’s `.codex/config.toml`. To check Python without changing Codex settings, use the [runtime check](PYTHON_RUNTIME.md#check-the-image-tools).

For manual registration, ask Codex for the installed Image Utility folder containing `tools` and `agents`. Use that absolute path and the absolute path of your project in a terminal.

## Windows

```powershell
$imagePluginRoot = '<absolute-installed-plugin-folder>'
$env:FAYE_WORKSPACE_ROOT = '<absolute-project-folder>'

powershell -NoProfile -ExecutionPolicy Bypass `
    -File "$imagePluginRoot\tools\run_python.ps1" `
    "$imagePluginRoot\tools\setup_codex.py" --apply
```

## macOS and Linux

```sh
image_plugin_root='/absolute/installed-plugin-folder'
export FAYE_WORKSPACE_ROOT='/absolute/project-folder'

sh "$image_plugin_root/tools/run_python.sh" \
    "$image_plugin_root/tools/setup_codex.py" --apply
```

## What registration changes

The launcher selects existing Python 3.10 or newer with `venv` and `ensurepip`, prepares locked Pillow 12.3.0 under the project's `.faye/runtime/faye-image-utility/`, and verifies image codecs and LittleCMS2. Preparation needs network access or the compatible hashed wheel in the project's wheel cache. It does not install Python or modify its base packages.

If an explicit interpreter is needed, set `FAYE_PYTHON` to its absolute executable path before running setup. Use that same base interpreter for later launcher calls; a different interpreter selects a separate runtime generation.

The setup script adds references for `image_processor`, `faye_image_painter`, and `faye_image_assessor` to the project's `.codex/config.toml`. Canonical agent files remain in the installed package. Existing settings and comments are preserved. Setup owns a checksummed block and rejects conflicting project role names, edited managed blocks, and linked configuration paths. It never changes the user's global Codex configuration or deletes existing agents.

Open the selected project as trusted in Codex and start a new session after setup. Project configuration is loaded only for trusted projects. Trust the actual project/repository root shown by Codex. Setup does not grant trust automatically.

## Repeat setup and plugin updates

Registration applies to the selected project. If a plugin update changes its installed folder, rerun the command for each project where you use named agents. An unchanged registration leaves your settings intact.

Omitting `--apply` reports the proposed registration without changing `.codex/config.toml`. Running it through the launcher can still prepare the project runtime. Use `tools/python_runtime_probe.py` through the same launcher to check a prepared runtime without changing registration.

## Permissions and failures

If Codex asks for permission to prepare the image tools, review the request before allowing it. If Windows still blocks `ensurepip`, use the [runtime check](PYTHON_RUNTIME.md#check-the-image-tools) in a terminal where you can create the project environment.

Register the agents in a terminal with permission to update the project's `.codex` directory. File-producing workflows also need project write access. Codex agents inherit parent permissions. The assessor must never write files or run Python. The parent prepares the runtime, validates results, and renders output.

If preparation fails, check `error.stage` and the [runtime troubleshooting steps](PYTHON_RUNTIME.md#errors). Agent registration cannot repair a missing Python installation or a blocked download.

Registration errors preserve existing project settings. Resolve conflicting role names or edits to the managed block before retrying. The script never forces an overwrite.

## References

- [Codex configuration reference](https://developers.openai.com/codex/config-reference): `agents.<name>.config_file` and trusted project configuration.
- [Codex subagents](https://developers.openai.com/codex/subagents): custom agents and inherited permissions.
- [Python runtime contract](PYTHON_RUNTIME.md): environment ownership, wheel policy, and launcher behavior.
