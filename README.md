# Faye Plugin Market

Choose a plugin for coding, image editing, or browser UI design and review. The marketplace supports Codex, Grok, and Antigravity. Your app supplies the model, tools, account, and permissions.

Repository: https://github.com/Fayegram-AI/plugin-market.git

Use the [setup website](https://plugin-market.fayegram.com/setup/) to choose your app and installation method, or read the [agent setup guide](market-info/SETUP.md) in this checkout. Choose a documented procedure. If the app procedure is unconfirmed, check the terminal options.

## Choose a Plugin

| Plugin | Purpose | Version | Skills |
| --- | --- | --- | ---: |
| [Faye Coding Assistant](plugins/faye-coding-assistant/README.md) | Plan, implement, and review repository changes. | `0.1.0-beta.7` | 14 |
| [Faye Image Utility](plugins/faye-image-utility/README.md) | Image auditing, editing, conversion, and rating estimates. | `0.1.0-beta.7` | 4 |
| [Faye UI System Engineer](plugins/faye-ui-system-engineer/README.md) | Web UI design, implementation, review, and inspection. | `0.1.0-beta.6` | 5 |

Follow a package link for requirements and examples, or browse the [complete skill inventory](plugins/README.md).

<details>
<summary>Complete skill inventory</summary>

| Plugin | Version | Packaged skills |
| --- | --- | --- |
| `faye-coding-assistant` | `0.1.0-beta.7` | `code-review`, `codebase-exploration`, `coding-goal-guardrails`, `coding-handoff`, `phase-implementation-review`, `reconcile-repository-docs`, `refactor-planning`, `report-coding-goal-progress`, `repository-change-planning`, `repository-debugging`, `repository-implementation`, `source-file-token-estimation`, `test-suite-health`, `verification-planning` |
| `faye-image-utility` | `0.1.0-beta.7` | `faye-image-age-rating`, `faye-image-artifact-audit`, `faye-image-format-converter`, `simple-paint-n-annotation` |
| `faye-ui-system-engineer` | `0.1.0-beta.6` | `ui-inspection`, `ui-system-architecture`, `ui-system-implementation`, `ui-system-review`, `ui-visual-design` |

</details>

## Getting Started

1. Choose your app, its desktop or terminal interface, and the source method in the setup guide. Grok Build uses a terminal interface.
2. Choose **Git repository** to register a URL or **Local copy** to use an existing folder. Run relative-path commands from the marketplace folder. Follow a confirmed procedure and install only the plugins you need.
3. Start a fresh session when required, confirm the selected plugins are available, and open their skill guides for examples and requirements.

- [Codex setup](market-info/SETUP.md#codex)
- [Grok Build setup](market-info/SETUP.md#grok-build)
- [Antigravity setup](market-info/SETUP.md#antigravity)

The [agent setup guide](market-info/SETUP.md) links to focused procedures for each app, interface, and source method. It explains how to reuse existing installations, interpret verification, and stop when an app procedure needs confirmation.

## Use a Skill

Choose a skill, describe the result you want, and provide the relevant files, images, or running application. Say whether you want analysis alone or changes to your project.

For example, select Coding Assistant's [codebase exploration skill](plugins/faye-coding-assistant/skills/codebase-exploration/SKILL.md) in your host and ask:

```text
Explain the structure of this repository and trace how a request reaches its handler. Keep this read-only.
```

This asks for understanding of the supplied repository. To change code afterward, choose the appropriate planning or implementation skill and explicitly describe the change.

Use the skill picker or invocation syntax in your app. Codex examples use `$skill-name`. Some skills require you to select them explicitly. Check the plugin guide for required tools, runtimes, and optional agents.

## Updates and Troubleshooting

Confirm the installed plugin's source and version. Follow your app's update or import instructions, then open a fresh session if the new skills do not appear.

<details>
<summary>The terminal does not recognize the command</summary>

The application may be missing, unavailable in this terminal, or too old for plugin commands.

1. Open a new terminal after installing the application.
2. Check its version and plugin help against the official command reference.
3. Do not paste interactive slash commands into the system terminal.

Expected: The application starts and its plugin commands or Plugins interface are available.

</details>

<details>
<summary>The Git repository cannot be added</summary>

The URL, network connection, or Git access may prevent fetching the marketplace.

1. Compare the source with the repository address in your selected guide.
2. Confirm access through your normal Git authentication flow; private repositories require access.
3. Retry after resolving access. Do not disable certificate checks or paste a token into the guide.

Expected: The intended marketplace is listed without an access error.

</details>

<details>
<summary>The local folder is not recognized</summary>

Marketplace registration uses the repository root; direct plugin installation uses an individual plugin folder.

1. For Codex or Grok registration, open the directory containing the marketplace registry and plugins folder.
2. For Antigravity terminal installation, select plugins/&lt;plugin-id&gt; inside that checkout.
3. Keep the existing checkout; do not delete it to retry registration.

Expected: The source is recognized and the desired packages are available.

</details>

<details>
<summary>The plugin is installed but its skills are missing</summary>

The session may predate installation, the plugin may be disabled, or a skill may require explicit invocation.

1. Check the plugin's installed and enabled state.
2. Start a fresh session and open the skill picker or the selected plugin's skill guide.
3. Check invocation and tool requirements. Installation does not grant extra tools or permissions.

Expected: Applicable skills can be discovered or explicitly invoked in the new session.

</details>

<details>
<summary>Grok does not show a newly installed skill</summary>

Discovery output can distinguish an unloaded package from a skill requiring an explicit request.

1. Check the plugin is enabled in /plugins, then start a new session.
2. Run the optional discovery command below and look for the selected plugin and its expected skill names.
3. If the package is present but a skill is not offered automatically, read its invocation requirements.

Inspect skill discovery (PowerShell or Bash/zsh):

```text
grok inspect --json
```

Expected: The applicable skill names appear, or an explicit-invocation requirement explains the difference.

</details>

<details>
<summary>The same plugin is already installed</summary>

A matching installation can be reused; another source may create ambiguity.

1. Compare the installed identity, source, and version with this guide.
2. Reuse a matching installation.
3. For another version or source, follow the product's update procedure after deciding which source to keep.

Expected: The intended source and version are identified without removing unrelated registrations.

</details>

When reporting a problem, include your app and version, plugin ID and version, skill, and error. Remove credentials and personal details. Follow [SECURITY.md](SECURITY.md) for security reports and [CONTRIBUTING.md](CONTRIBUTING.md) for repository maintenance.

## Validation

Run `npm run validate` from the repository root to check package files, registries, metadata, and licensing.

## Documentation and Licensing

- [Installation and agent setup](market-info/SETUP.md) covers native host installation and verification.
- [Plugin and skill inventory](plugins/README.md) lists the packages actually included in this checkout.
- Each linked package README covers its workflows, tools, and license; its `skills/` directory contains the actual skill instructions.

Website: https://plugin-market.fayegram.com

Each plugin has its own MIT `LICENSE` and `FAYEGRAM_ASSETS.md` identity-asset policy. See [LICENSING.md](LICENSING.md) for the terms covering plugins, the repository, and the website.
