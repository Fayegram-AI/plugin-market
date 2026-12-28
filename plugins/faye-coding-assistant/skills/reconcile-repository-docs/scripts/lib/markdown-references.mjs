// Extract the supported local-reference syntax without claiming full Markdown parsing.

export function extractMarkdownReferences(markdown) {
    const source = stripUtf8Bom(String(markdown));
    const { masked, blocks } = maskCode(source);
    const references = extractReferenceDefinitions(masked);
    for (const [start, end] of blocks) {
        collectInlineReferences(masked, start, end, references);
    }

    return references.sort((left, right) => (
        left.offset - right.offset
        || compareText(left.kind, right.kind)
    ));
}

export function stripUtf8Bom(value) {
    return value.charCodeAt(0) === 0xFEFF ? value.slice(1) : value;
}

function extractReferenceDefinitions(markdown) {
    const references = [];
    const linePattern = /^( {0,3})\[([^\]\n]+)\]:[ \t]*(?:<([^>\n]+)>|([^\s]+))/gm;

    for (const match of markdown.matchAll(linePattern)) {
        if (match[2].trim().startsWith("^")) {
            continue;
        }

        const destination = match[3] ?? match[4] ?? "";
        const destinationOffset = match.index + match[0].lastIndexOf(destination);
        references.push({
            kind: "reference-definition",
            destination,
            line: lineNumberAt(markdown, destinationOffset),
            offset: destinationOffset
        });
    }

    return references;
}

function collectInlineReferences(markdown, start, end, references, imagesOnly = false) {
    for (let index = start; index < end; index += 1) {
        const isImage = markdown[index] === "!" && markdown[index + 1] === "[" && !isEscaped(markdown, index);
        if (imagesOnly && !isImage) {
            continue;
        }
        const bracketIndex = isImage ? index + 1 : index;
        if (markdown[bracketIndex] !== "[" || isEscaped(markdown, bracketIndex)) {
            continue;
        }

        const labelEnd = findLabelEnd(markdown, bracketIndex, end);
        if (labelEnd < 0 || markdown[labelEnd + 1] !== "(") {
            continue;
        }

        const destination = readInlineDestination(markdown, labelEnd + 1, end);
        if (!destination || destination.closingIndex >= end) {
            continue;
        }

        // A link label can contain images. Scan only that range, keeping file offsets.
        if (!isImage) {
            collectInlineReferences(markdown, bracketIndex + 1, labelEnd, references, true);
        }
        references.push({
            kind: isImage ? "image" : "inline-link",
            destination: destination.value,
            line: lineNumberAt(markdown, destination.offset),
            offset: destination.offset
        });
        index = destination.closingIndex;
    }
}

function isLinkWhitespace(character) {
    return character === " " || character === "\t" || character === "\n" || character === "\r";
}

function skipLinkWhitespace(markdown, cursor, end) {
    while (cursor < end && isLinkWhitespace(markdown[cursor])) {
        cursor += 1;
    }
    return cursor;
}

function readInlineDestination(markdown, openingParenthesis, end) {
    let cursor = skipLinkWhitespace(markdown, openingParenthesis + 1, end);

    if (markdown[cursor] === ">") {
        return null;
    }

    if (markdown[cursor] === "<") {
        const start = cursor + 1;
        cursor = start;
        while (cursor < end && markdown[cursor] !== ">") {
            if (markdown[cursor] === "\n" || markdown[cursor] === "<") {
                return null;
            }
            cursor += 1;
        }
        if (markdown[cursor] !== ">") {
            return null;
        }

        const closingIndex = findClosingParenthesis(markdown, cursor + 1, end);
        if (closingIndex < 0) {
            return null;
        }
        return {
            value: markdown.slice(start, cursor),
            offset: start,
            closingIndex
        };
    }

    const start = cursor;
    let nestedParentheses = 0;
    while (cursor < end) {
        const character = markdown[cursor];
        if (character === "\\") {
            cursor += 2;
            continue;
        }
        if (character === "(") {
            nestedParentheses += 1;
        } else if (character === ")") {
            if (nestedParentheses === 0) {
                return {
                    value: markdown.slice(start, cursor),
                    offset: start,
                    closingIndex: cursor
                };
            }
            nestedParentheses -= 1;
        } else if (isLinkWhitespace(character) && nestedParentheses === 0) {
            const closingIndex = findClosingParenthesis(markdown, cursor, end);
            if (closingIndex < 0) {
                return null;
            }
            return {
                value: markdown.slice(start, cursor),
                offset: start,
                closingIndex
            };
        }
        cursor += 1;
    }

    return null;
}

function findClosingParenthesis(markdown, start, end) {
    let cursor = skipLinkWhitespace(markdown, start, end);

    if (markdown[cursor] === ")") {
        return cursor;
    }

    const quote = markdown[cursor];
    const pairedClose = quote === "(" ? ")" : quote;
    if (quote !== '"' && quote !== "'" && quote !== "(") {
        return -1;
    }

    cursor += 1;
    while (cursor < end && markdown[cursor] !== pairedClose) {
        if (markdown[cursor] === "\\") {
            cursor += 2;
        } else {
            cursor += 1;
        }
    }
    if (markdown[cursor] !== pairedClose) {
        return -1;
    }

    cursor = skipLinkWhitespace(markdown, cursor + 1, end);
    return markdown[cursor] === ")" ? cursor : -1;
}

function findLabelEnd(markdown, start, end) {
    // Each nested opener records whether it introduced an inline image.
    const nestedImages = [];
    for (let cursor = start + 1; cursor < end; cursor += 1) {
        if (markdown[cursor] === "[" && !isEscaped(markdown, cursor)) {
            nestedImages.push(markdown[cursor - 1] === "!" && !isEscaped(markdown, cursor - 1));
        } else if (markdown[cursor] === "]" && !isEscaped(markdown, cursor)) {
            if (!nestedImages.length) {
                return cursor;
            }
            if (nestedImages.pop() && markdown[cursor + 1] === "(") {
                // Brackets in a complete image destination or title are not label syntax.
                const image = readInlineDestination(markdown, cursor + 1, end);
                if (image && image.closingIndex < end) {
                    cursor = image.closingIndex;
                }
            }
        }
    }
    return -1;
}

function maskCode(markdown) {
    const characters = markdown.split("");
    maskFencedCode(markdown, characters);

    // A blank line or fence ends both code spans and links. Capture boundaries
    // before masking spans, which can turn a valid line of a label into spaces.
    const prose = characters.join("");
    const blocks = [];
    let blockStart = 0;
    for (const blank of prose.matchAll(/(?:^|\n)[ \t]*\r?(?=\n|$)/g)) {
        if (blockStart < blank.index) {
            blocks.push([blockStart, blank.index]);
        }
        blockStart = blank.index + blank[0].length;
    }
    if (blockStart < prose.length) {
        blocks.push([blockStart, prose.length]);
    }
    for (const [start, end] of blocks) {
        maskInlineCode(prose, characters, start, end);
    }

    return { masked: characters.join(""), blocks };
}

function maskFencedCode(markdown, characters) {
    let fence = null;
    let lineStart = 0;

    while (lineStart <= markdown.length) {
        const newlineIndex = markdown.indexOf("\n", lineStart);
        const lineEnd = newlineIndex < 0 ? markdown.length : newlineIndex;
        const line = markdown.slice(lineStart, lineEnd);
        const fenceMatch = line.match(/^ {0,3}(`{3,}|~{3,})([^\n]*)$/);

        if (fence) {
            maskRange(characters, lineStart, lineEnd);
            if (
                fenceMatch
                && fenceMatch[1][0] === fence.character
                && fenceMatch[1].length >= fence.length
                && /^[ \t]*\r?$/.test(fenceMatch[2])
            ) {
                fence = null;
            }
        } else if (fenceMatch) {
            fence = {
                character: fenceMatch[1][0],
                length: fenceMatch[1].length
            };
            maskRange(characters, lineStart, lineEnd);
        }

        if (newlineIndex < 0) {
            break;
        }
        lineStart = newlineIndex + 1;
    }
}

function maskInlineCode(markdown, characters, blockStart, blockEnd) {
    const runs = [...markdown.slice(blockStart, blockEnd).matchAll(/`+/g)];
    const nextByLength = new Map();
    const closingRuns = [];

    // Index complete runs once: a longer run cannot close a shorter span.
    for (let index = runs.length - 1; index >= 0; index -= 1) {
        const length = runs[index][0].length;
        closingRuns[index] = nextByLength.get(length);
        nextByLength.set(length, index);
    }

    for (let index = 0; index < runs.length; index += 1) {
        const runStart = blockStart + runs[index].index;
        const closingIndex = closingRuns[index];
        if (closingIndex === undefined || isEscaped(markdown, runStart)) {
            continue;
        }

        const closing = runs[closingIndex];
        maskRange(characters, runStart, blockStart + closing.index + closing[0].length);
        index = closingIndex;
    }
}

function maskRange(characters, start, end) {
    for (let index = start; index < end; index += 1) {
        if (characters[index] !== "\n" && characters[index] !== "\r") {
            characters[index] = " ";
        }
    }
}

function isEscaped(markdown, index) {
    let backslashes = 0;
    for (let cursor = index - 1; cursor >= 0 && markdown[cursor] === "\\"; cursor -= 1) {
        backslashes += 1;
    }
    return backslashes % 2 === 1;
}

function lineNumberAt(markdown, offset) {
    let line = 1;
    for (let index = 0; index < offset; index += 1) {
        if (markdown[index] === "\n") {
            line += 1;
        }
    }
    return line;
}

function compareText(left, right) {
    return left === right ? 0 : (left < right ? -1 : 1);
}
