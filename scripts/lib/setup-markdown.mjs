/** Generate the setup index and a focused guide for each source. */
function blocks(commands) {
    return commands.flatMap(command => {
        const variants = command.agentVariants ?? command.variants;
        if (command.kind !== "terminal") return [`${command.label} — enter inside the application:`, "", "```text", variants.powershell, "```", ""];
        if (variants.powershell === variants.bash) return [`${command.label} — PowerShell or Bash/zsh:`, "", "```text", variants.powershell, "```", ""];
        return [command.label, "", "PowerShell:", "", "```powershell", variants.powershell, "```", "", "Bash/zsh:", "", "```bash", variants.bash, "```", ""];
    });
}
function renderStep(value, level = "###") {
    return [`${level} ${value.title}`, "", ...value.paragraphs.flatMap(text => [text, ""]), ...blocks(value.commands), `Expected: ${value.expected}`, ""];
}
const methodLabel = method => method === "git" ? "Git repository" : "Local copy";
export function renderAgentIndex(guide) {
    const lines = [
        `# ${guide.title}`, "", guide.summary, "",
        `Marketplace: \`${guide.marketplace.name}\` · [Setup data](setup.json) · [Plugin manifest](manifest.json)`, "",
        guide.repositoryUrl ? `Repository: ${guide.repositoryUrl}` : "Use this folder as the local marketplace source.", "",
        "## Available plugins", "",
        ...guide.plugins.map(plugin => `- **${plugin.name}**: \`${plugin.id}\`, version \`${plugin.version}\`. Skills: ${plugin.skills.map(skill => `\`${skill}\``).join(", ") || "see package instructions"}.`),
        ...(guide.plugins.length ? [] : ["No plugins are currently available to install."]), "",
        "## Instructions for agents", "", ...guide.agentRules.map(rule => `- ${rule}`), ""
    ];
    for (const product of guide.products) {
        lines.push(`## ${product.label}`, "");
        for (const flow of guide.flows.filter(item => item.product === product.id)) {
            const surface = product.interfaces.find(item => item.id === flow.interface);
            lines.push(`- [${surface.label} / ${methodLabel(flow.method)}](setup/${product.id}/${flow.interface}/${flow.method}.md)`);
        }
        lines.push("");
    }
    return lines.join("\n");
}

export function renderAgentFlow(guide, flow) {
    const product = guide.products.find(item => item.id === flow.product);
    const lines = [
        `# ${flow.title} — ${methodLabel(flow.method)}`, "",
        "[All guides and agent instructions](../../../SETUP.md) · [Setup data](../../../setup.json) · [Plugin manifest](../../../manifest.json)", "",
        flow.summary, "", `Marketplace: \`${guide.marketplace.name}\``, ""
    ];
    if (flow.status === "reference") {
        lines.push(`[Official ${product.label} documentation](${product.documentationUrl})`, "",
            `## ${flow.start.title}`, "", ...flow.start.paragraphs.flatMap(value => [value, ""]),
            "Leave sign-in and trust prompts to the user. Install only requested plugins and ask before switching methods. Report only the results you observe.", "");
        const terminal = guide.flows.find(item => item.product === flow.product && item.interface === "terminal"
            && item.method === flow.method && item.status === "ready");
        if (terminal) lines.push(`[Terminal instructions for the same source](../terminal/${flow.method}.md)`, "");
        return lines.join("\n");
    }
    lines.push("## Requirements", "", ...flow.prerequisites.map(value => `- ${value}`), "",
        "## Instructions for agents", "", ...guide.agentRules.map(rule => `- ${rule}`), "");
    const app = flow.product === "antigravity" ? "agy" : flow.product;
    lines.push("## Selection and source facts", "", guide.repositoryUrl ? `Repository: ${guide.repositoryUrl}` : "Use the supplied local copy.", "");
    if (flow.method === "local") lines.push("Before running a command, resolve the user's actual absolute path and replace the example path.", "");
    lines.push("## Inspect first and reuse matching state", "", `Use \`${app} plugin list${app === "agy" ? "" : " --json"}\` to inspect the existing installation. ${app === "codex" ? "Read the installed entries and compare pluginId, marketplaceName, version, installed, and enabled where present." : "Compare selected package names, versions, and enabled state where exposed."}`, "");
    if (app !== "agy") lines.push(`Use \`${app} plugin marketplace list${app === "codex" ? " --json" : ""}\` to compare registered source locations. Reuse the intended source; ask about conflicting sources before replacing them.`, "");
    if (flow.preparationChoices?.length) {
        lines.push("## Prepare the local copy — choose one option", "", "These are alternatives, not consecutive steps. Reuse an appropriate existing copy before obtaining another. Resolve the actual marketplace root, check its registry identity and selected package manifests, and compare versions with this guide. Explain any mismatch before updating or replacing the source.", "");
        for (const choice of flow.preparationChoices) lines.push(...renderStep(choice));
    }
    if (app === "grok") lines.push("## Interactive steps and handoff", "", "The Marketplace tab and its trust prompt require interaction inside Grok. If you cannot operate that interface, ask the user to complete the named step and report what they observe. Do not claim you selected or installed anything you did not observe. The direct CLI route below is an alternative: do not silently replace the requested marketplace workflow with it.", "");
    lines.push("## Install through the selected method", "");
    for (const current of flow.steps) lines.push(...renderStep(current));
    for (const selection of flow.packages) {
        const plugin = guide.plugins.find(item => item.id === selection.pluginId);
        lines.push(`### If requested: ${plugin.name}`, "", `Identity: \`${plugin.id}\`; expected version: \`${plugin.version}\`.`, "", ...selection.paragraphs.flatMap(value => [value, ""]), ...blocks(selection.commands), `Expected: ${selection.expected}`, "");
    }
    if (!flow.packages.length) lines.push("No plugins are currently available. Do not install an excluded or coming-soon package.", "");
    lines.push(...renderStep(flow.start, "##"));
    lines.push("## Optional alternatives — do not run by default", "");
    for (const current of flow.alternatives) lines.push(...renderStep(current));
    lines.push("## Later management — requires the corresponding user request", "");
    for (const current of flow.management) lines.push(...renderStep(current));
    return lines.join("\n");
}
