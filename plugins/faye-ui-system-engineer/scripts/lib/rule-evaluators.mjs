/**
 * Evaluate the public rule catalog against structural source models.
 */

const SPACING_PROPERTIES = new Set([
    "top", "right", "bottom", "left", "gap", "row-gap", "column-gap",
    "margin", "margin-top", "margin-right", "margin-bottom", "margin-left",
    "padding", "padding-top", "padding-right", "padding-bottom", "padding-left",
    "inset", "inset-block", "inset-block-start", "inset-block-end",
    "inset-inline", "inset-inline-start", "inset-inline-end",
    "margin-block", "margin-block-start", "margin-block-end",
    "margin-inline", "margin-inline-start", "margin-inline-end",
    "padding-block", "padding-block-start", "padding-block-end",
    "padding-inline", "padding-inline-start", "padding-inline-end"
]);

const CLICK_ATTRIBUTES = new Set([
    "@click",
    "onclick",
    "on:click",
    "v-on:click"
]);
const KEYBOARD_ATTRIBUTES = new Set([
    "@keydown",
    "@keyup",
    "onkeydown",
    "onkeyup",
    "on:keydown",
    "on:keyup",
    "v-on:keydown",
    "v-on:keyup"
]);
const TABINDEX_ATTRIBUTES = new Set([
    ":tabindex",
    "tabindex",
    "v-bind:tabindex"
]);
const JS_DECIMAL_LITERAL = /^[+-]?(?:(?:0|[1-9]\d*)(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/iu;
const ROLE_ATTRIBUTES = new Set([
    ":role",
    "role",
    "v-bind:role"
]);
const ALT_ATTRIBUTES = new Set([
    ":alt",
    "alt",
    "v-bind:alt"
]);
const STYLE_ATTRIBUTES = new Set([
    ":style",
    "style",
    "v-bind:style"
]);
const GLOBAL_ELEMENTS = new Set([
    "a",
    "button",
    "dialog",
    "input",
    "label",
    "select",
    "textarea"
]);
const INTERACTIVE_ROLES = new Set([
    "button",
    "checkbox",
    "combobox",
    "grid",
    "gridcell",
    "link",
    "listbox",
    "menu",
    "menubar",
    "menuitem",
    "menuitemcheckbox",
    "menuitemradio",
    "option",
    "radio",
    "radiogroup",
    "scrollbar",
    "searchbox",
    "separator",
    "slider",
    "spinbutton",
    "switch",
    "tab",
    "tablist",
    "textbox",
    "tree",
    "treegrid",
    "treeitem"
]);
const RECOGNIZED_ROLES = new Set([
    ...INTERACTIVE_ROLES,
    "alert",
    "alertdialog",
    "application",
    "article",
    "banner",
    "blockquote",
    "caption",
    "cell",
    "code",
    "columnheader",
    "comment",
    "complementary",
    "contentinfo",
    "definition",
    "deletion",
    "dialog",
    "directory",
    "document",
    "emphasis",
    "feed",
    "figure",
    "form",
    "generic",
    "group",
    "heading",
    "image",
    "img",
    "insertion",
    "list",
    "listitem",
    "log",
    "main",
    "marquee",
    "mark",
    "math",
    "meter",
    "navigation",
    "none",
    "note",
    "paragraph",
    "presentation",
    "progressbar",
    "region",
    "row",
    "rowgroup",
    "rowheader",
    "search",
    "status",
    "strong",
    "subscript",
    "suggestion",
    "superscript",
    "table",
    "tabpanel",
    "term",
    "time",
    "timer",
    "toolbar",
    "tooltip"
]);

export function evaluateFileRules(analysis) {
    return [
        ...evaluateStyleRules(analysis),
        ...evaluateMarkupRules(analysis),
        ...evaluateFileRulesOnly(analysis)
    ];
}

export function styleClusterOccurrences(analysis) {
    const occurrences = [];

    for (const rule of analysis.styleRules) {
        if (rule.declarations.length < 3) {
            continue;
        }

        occurrences.push({
            signature: rule.declarations
                .map((item) => `${item.property}:${item.value}`)
                .sort((left, right) => left.localeCompare(right))
                .join(";"),
            line: rule.line,
            selector: rule.selector
        });
    }

    return occurrences;
}

function evaluateStyleRules(analysis) {
    const matches = [];

    for (const rule of analysis.styleRules) {
        for (const declaration of rule.declarations) {
            appendDeclarationMatches(matches, declaration);
        }

        if (rule.topLevel && hasGlobalElementSelector(rule.selector)) {
            matches.push(match(
                "global-element-selector",
                rule.line,
                rule.selector
            ));
        }
    }

    return matches;
}

function appendDeclarationMatches(matches, declaration) {
    const property = declaration.property;
    const value = declaration.activeValue;
    const colorValue = maskCssUrlFunctions(value);
    const priority = /!\s*important\s*$/iu.exec(value);
    const exactValue = value.slice(0, priority?.index).trim();

    if (/#[\da-f]{3,8}\b|(?:rgb|hsl)a?\([^)]*\)/iu.test(colorValue)) {
        matches.push(match("raw-color-value", declaration.line, declaration.evidence));
    }

    if (SPACING_PROPERTIES.has(property) && hasLiteralLength(value, { nonzero: true })) {
        matches.push(match("raw-spacing-value", declaration.line, declaration.evidence));
    }

    if (property === "font-size" && hasLiteralLength(value)) {
        matches.push(match("raw-font-size", declaration.line, declaration.evidence));
    }

    if (property === "border-radius" && hasLiteralLength(value)) {
        matches.push(match("raw-border-radius", declaration.line, declaration.evidence));
    }

    if (property === "z-index" && /^[+-]?\d+$/u.test(exactValue)) {
        matches.push(match("numeric-z-index", declaration.line, declaration.evidence));
    }

    if (priority) {
        matches.push(match("important-override", declaration.line, declaration.evidence));
    }

    if (property === "outline" && removesOutline(exactValue)) {
        matches.push(match("focus-outline-removed", declaration.line, declaration.evidence));
    }
}

function evaluateMarkupRules(analysis) {
    const matches = [];

    for (const element of analysis.markupElements) {
        const tabIndex = staticTabIndex(findAttribute(element, TABINDEX_ATTRIBUTES));
        if (hasAttribute(element, STYLE_ATTRIBUTES)
            || [...element.attributes.keys()].some((name) => name.startsWith("style:"))) {
            matches.push(match("inline-style", element.line, element.evidence));
        }

        if (new Set(["div", "span"]).has(element.name)
            && hasActiveHandler(element, CLICK_ATTRIBUTES)
            && !hasCompleteInteractiveContract(element, tabIndex)) {
            matches.push(match(
                "nonsemantic-click-target",
                element.line,
                element.evidence
            ));
        }

        if (element.name === "img" && !hasAttribute(element, ALT_ATTRIBUTES)) {
            matches.push(match("image-without-alt", element.line, element.evidence));
        }

        if (tabIndex > 0) {
            matches.push(match("positive-tabindex", element.line, element.evidence));
        }
    }

    return matches;
}

function evaluateFileRulesOnly(analysis) {
    if (analysis.lines <= 600) {
        return [];
    }

    return [
        match("large-ui-source", 1, `${analysis.lines} lines`)
    ];
}

function hasCompleteInteractiveContract(element, tabIndex) {
    const role = findAttribute(element, ROLE_ATTRIBUTES);
    const contentEditable = element.attributes.get("contenteditable");
    const focusable = isContentEditable(contentEditable)
        || tabIndex === null || tabIndex >= 0;

    return isInteractiveRole(role)
        && Boolean(focusable)
        && hasActiveHandler(element, KEYBOARD_ATTRIBUTES);
}

function isInteractiveRole(attribute) {
    if (!attribute || attribute.value === null) {
        return false;
    }

    const staticValue = staticStringAttributeValue(attribute);
    if (staticValue === null) {
        // An unresolved expression remains a verification boundary. Treat it as
        // potentially valid rather than fabricating a warning.
        return true;
    }

    const firstRecognizedRole = staticValue
        .trim()
        .toLowerCase()
        .split(/\s+/u)
        .find((role) => RECOGNIZED_ROLES.has(role));

    return INTERACTIVE_ROLES.has(firstRecognizedRole);
}

function staticStringAttributeValue(attribute) {
    const value = attribute.value.trim();
    if (!attribute.dynamic) {
        return value;
    }

    const quoted = value.match(/^(?:"([^"\\]*)"|'([^'\\]*)')$/u);
    if (quoted) {
        return quoted[1] ?? quoted[2];
    }

    const template = value.match(/^`([^`$\\]*)`$/u);
    if (template) {
        return template[1];
    }

    if (/^(?:false|true|null|undefined|void\s+0|NaN)$/iu.test(value) || JS_DECIMAL_LITERAL.test(value)) {
        return "";
    }

    return null;
}

function hasActiveHandler(element, names) {
    return isStaticallyActiveAttribute(findAttribute(element, names));
}

function isStaticallyActiveAttribute(attribute) {
    if (!attribute) {
        return false;
    }
    if (attribute.value === null) {
        return true;
    }

    const value = attribute.value.trim();
    return value.length > 0
        && !/^(?:false|null|undefined|void\s+0|["']\s*["']|`\s*`)$/iu.test(value);
}

// null denotes an unresolved binding. NaN denotes an absent or invalid literal.
function staticTabIndex(attribute) {
    if (!attribute || attribute.value === null) {
        return NaN;
    }

    if (attribute.dynamic && JS_DECIMAL_LITERAL.test(attribute.value.trim())) {
        const number = Number(attribute.value);
        return Number.isInteger(number) ? number : NaN;
    }
    const literal = attribute.dynamic ? staticStringAttributeValue(attribute) : attribute.value;
    if (literal === null) {
        return null;
    }
    return /^[\t\n\f\r ]*[+-]?\d+[\t\n\f\r ]*$/u.test(literal) ? Number(literal) : NaN;
}

function isContentEditable(attribute) {
    if (!attribute) {
        return false;
    }

    if (attribute.value === null) {
        return true;
    }

    return !/^(?:false|null|undefined)$/iu.test(attribute.value.trim());
}

function hasGlobalElementSelector(selector) {
    return selector.split(",").some((part) => {
        const first = part.trim().match(/^([a-z][\w-]*)/iu)?.[1];
        return first ? GLOBAL_ELEMENTS.has(first.toLowerCase()) : false;
    });
}

function findAttribute(element, names) {
    for (const name of names) {
        const attribute = element.attributes.get(name);
        if (attribute) {
            return attribute;
        }
    }

    for (const [name, attribute] of element.attributes) {
        if (names.has(baseDirectiveName(name, attribute.name))) {
            return attribute;
        }
    }

    return null;
}

function baseDirectiveName(name, originalName) {
    if (name.startsWith("@") || name.startsWith("v-on:")) {
        return name.split(".", 1)[0];
    }

    if (name.startsWith("on:")) {
        return name.split("|", 1)[0];
    }

    if (/^on(?:Click|KeyDown|KeyUp)Capture$/u.test(originalName)) {
        return name.slice(0, -"capture".length);
    }

    return name;
}

function hasAttribute(element, names) {
    return Boolean(findAttribute(element, names));
}

function maskCssUrlFunctions(value) {
    const active = value.split("");
    const pattern = /(?<![-\w])url\s*\(/giu;
    let match;

    while ((match = pattern.exec(value)) !== null) {
        let depth = 1;
        let index = pattern.lastIndex;

        while (index < value.length && depth > 0) {
            if (value[index] === "(") {
                depth += 1;
            } else if (value[index] === ")") {
                depth -= 1;
            }
            index += 1;
        }

        for (let offset = match.index; offset < index; offset += 1) {
            active[offset] = " ";
        }
        pattern.lastIndex = index;
    }

    return active.join("");
}

function removesOutline(value) {
    // A hash color can touch the preceding component. Keep its digits together
    // and ignore channels and fallbacks inside functions, including nested ones.
    let depth = 0;
    for (const [token] of value.matchAll(/[()]|#?[^\s()#]+/gu)) {
        if (token === "(") {
            depth += 1;
        } else if (token === ")") {
            depth -= 1;
        } else if (depth === 0 && /^(?:none|[+-]?(?:0+(?:\.0+)?|\.0+)(?:e[+-]?\d+)?[a-z%]*)$/iu.test(token)) {
            return true;
        }
    }
    return false;
}

function hasLiteralLength(value, { nonzero = false } = {}) {
    const pattern = /(?:^|[\s(,*/])([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(?:px|r?em)(?=$|[\s),*/!])/giu;

    for (const match of value.matchAll(pattern)) {
        if (!nonzero || Number(match[1]) !== 0) {
            return true;
        }
    }
    return false;
}

function match(ruleId, line, evidence) {
    return {
        ruleId,
        line,
        evidence: compact(evidence)
    };
}

function compact(value) {
    return value.replace(/\s+/gu, " ").trim().slice(0, 160);
}
