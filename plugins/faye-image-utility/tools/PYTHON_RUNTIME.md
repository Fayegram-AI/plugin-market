# Project-local Python Runtime

The first conversion, edit or rating estimate prepares the image tools automatically. Codex supplies the project folder and locates the launcher. No agent registration is required. An image audit needs no Python runtime.

## Check the image tools

Ask Codex to check the Image Utility runtime for the open project. This check can create the isolated environment and download dependencies. It leaves Codex settings and images untouched. A successful check reports `status` as `ok`.

To run the check yourself, start in your project folder. Ask Codex for the installed Image Utility folder containing `tools` and `agents`, then substitute its absolute path below. Use the same project and Python installation for subsequent work.

### Windows

```powershell
$imagePluginRoot = '<absolute-installed-plugin-folder>'
$env:FAYE_WORKSPACE_ROOT = (Get-Location).Path
powershell -NoProfile -ExecutionPolicy Bypass -File "$imagePluginRoot\tools\run_python.ps1" `
    "$imagePluginRoot\tools\python_runtime_probe.py"
```

### macOS and Linux

```sh
image_plugin_root='/absolute/installed-plugin-folder'
FAYE_WORKSPACE_ROOT="$PWD" sh "$image_plugin_root/tools/run_python.sh" \
    "$image_plugin_root/tools/python_runtime_probe.py"
```

## Calling other scripts

Replace the probe path with the absolute script path and append its arguments. Follow the [workspace storage protocol](../references/workspace-storage.md). Pass the active project’s absolute path as `FAYE_WORKSPACE_ROOT`. A fresh `FAYE_SESSION_ID` per task allows reuse of unchanged Git checks. Renew it on resume or omit it to check on each invocation.

Explicit relative paths use the working directory. Windows PowerShell reserves a lone trailing `-` under `-File`. Use `--request=-` or `--input=-` for JSON or Base64 text. The PowerShell launcher passes pipeline text as UTF-8 without a byte-order mark. Use a file path for binary image input on Windows.

## Automatic isolated setup

The launcher selects an existing Python >=3.10. Windows tries `py -3`, `python3` and `python` in order, checking other matches when an alias fails. Ubuntu and macOS try `python3` and `python`. To choose a specific interpreter, set `FAYE_PYTHON` to its absolute executable path.

Existing Python must include venv/ensurepip. The bootstrap never installs system Python, OS packages, or packages into the base interpreter. Pillow>=12.3.0 with LittleCMS2 is required; `requirements.lock` pins Pillow==12.3.0 with published binary-wheel hashes. No source builds or compiler installations are attempted.

Dependencies live under `.faye/runtime/faye-image-utility/`. Setup uses a native process lock and final-location virtual environments without system site packages. Only publish a ready record after Pillow, LittleCMS2, JPEG, PNG, and WebP checks pass. Lock, interpreter, platform, or location changes select a fresh generation. Healthy environments are reused offline, never relocated or upgraded in place. Failed setup reports `error.stage` and a subprocess `error.processExitCode` when available. Phase names distinguish environment creation, wheel download, wheel installation, and verification; raw installer output remains private. Installer scratch and wheel/pip caches remain inside `.faye/`. Python bytecode writes beside installed plugin code are suppressed. CPython's optional POSIX lib64 alias is removed from newly created environments; the normal lib path stays.

First-time setup and actual stale-session cleanup emit brief stderr notices. Healthy reuse is quiet. Preserve target stdin, arguments, stdout, and exit status. Cleanup happens on next use; no scheduler, background service, or automation is created. State, artifacts, caches, and runtime environments are never age-deleted.

## Errors

Errors contain `status`, `requirements` (`python: >=3.10`, `pillow: >=12.3.0`, `colorManagement: LittleCMS2`), and `error` with `code`, `message`, and `installInstructions`. Bootstrap failures exit 24. Target failures retain their own output/error schemas and exit codes.

Launcher/base errors: `python_not_found`, `python_too_old`, `runtime_probe_missing`, `python_script_missing`.

Probe diagnostics: `pillow_missing`, `pillow_too_old`, `color_management_unavailable`, `codec_unavailable`.

Bootstrap errors: `workspace_setup_failed`, `dependency_lock_invalid`, `python_prerequisite_missing`, `dependency_setup_failed`, `runtime_verification_failed`.

If your host blocks setup before the tool starts, review the permission request for one retry. If setup still fails, check `error.stage` and follow the reported `installInstructions`. For `create_environment`, confirm write access and Python’s `venv` and `ensurepip` support. For wheel download or installation failures, check connectivity and wheel compatibility. Run the runtime check again before resuming work. If an edit or conversion may have written a file, check the destination before repeating it.
