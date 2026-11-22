# Codex project setup

Run this setup after installing the plugin, before starting image work in a new project on Windows, macOS, or Linux. Use an ordinary terminal with the existing Python installation. Set the installed plugin folder and an existing project folder to absolute paths.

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

## Setup behavior

The launcher selects existing Python 3.10 or newer with `venv` and `ensurepip`, prepares locked Pillow 12.3.0 under the project's `.faye/runtime/faye-image-utility/`, and verifies image codecs and LittleCMS2. Preparation needs network access or the compatible hashed wheel in the project's wheel cache. It does not install Python or modify its base packages.

If an explicit interpreter is needed, set `FAYE_PYTHON` to its absolute executable path before running setup. Use that same base interpreter for later launcher calls; a different interpreter selects a separate runtime generation.

The setup script adds references for `image_processor`, `faye_image_painter`, and `faye_image_assessor` to the project's `.codex/config.toml`. Canonical agent files remain in the installed package. Existing settings and comments are preserved. Setup owns a checksummed block and rejects conflicting project role names, edited managed blocks, and linked configuration paths. It never changes the user's global Codex configuration or deletes existing agents.

Open the selected project as trusted in Codex and start a new session after setup. Project configuration is loaded only for trusted projects. Trust the actual project/repository root shown by Codex. Setup does not grant trust automatically.

## Repeat setup and plugin updates

Repeat the same command safely: unchanged registration is a no-op, and a healthy runtime is reused. Rerun setup after an update changes the installed plugin folder; the owned references are updated while unrelated project settings remain intact. Setup is required separately for each project.

Omitting `--apply` reports the proposed registration without changing `.codex/config.toml`. Running it through the launcher can still prepare the project runtime. Use `tools/python_runtime_probe.py` through the same launcher to check a prepared runtime without changing registration.

## Permissions and failures

Restricted Windows Codex sessions can prevent `ensurepip` from writing its temporary directory during first-time environment creation. Prepare the runtime in an ordinary terminal before starting that session.

Run registration in the ordinary terminal: `.codex` is a protected configuration path in sandboxed Codex workspaces. Later file-producing workflows need project write access. The assessor's packaged `sandbox_mode = "read-only"` is a default; parent runtime permission overrides can determine its effective permissions. Its task instructions prohibit writing files and executing Python. The parent owns runtime preparation, validation, and rendering. Do not interpret task behavior or the TOML default as proof of an enforced read-only boundary.

Runtime setup failures include a safe `error.stage` (`create_environment`, `download_wheel`, `install_wheel`, or `verify_runtime`) and, for a failed subprocess, `error.processExitCode`. Installer output is not echoed because it may contain private index/proxy credentials. At `create_environment`, verify `venv`/`ensurepip` support and run preparation in the ordinary terminal. For wheel failures, check network/cache availability and compatibility with the bundled hash lock. A failed preparation never publishes a ready runtime.

Registration errors preserve existing project settings. Resolve an existing role name or edited managed block explicitly, then retry; setup does not offer a force-overwrite mode.

## References

- [Codex configuration reference](https://developers.openai.com/codex/config-reference): `agents.<name>.config_file` and trusted project configuration.
- [Codex subagents](https://developers.openai.com/codex/subagents): custom agents, inherited permissions, and parent runtime overrides.
- [Python runtime contract](PYTHON_RUNTIME.md): environment ownership, wheel policy, and launcher behavior.
