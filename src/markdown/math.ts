import katex from "katex";
import type { MarkedExtension } from "marked";
import { escapeHtml } from "./util";

/**
 * `$inline$`, `$$display$$` and ```` ```math ```` fences, rendered with KaTeX.
 *
 * Dollar rules follow GitHub/pandoc so prices stay prose: the opening `$` must
 * not be followed by whitespace, the closing `$` must not be preceded by
 * whitespace or followed by a digit ("$5 and $10" is text), and `\$` is a
 * literal dollar. Code spans and fences are never touched, since marked does
 * not run inline tokenizers inside them.
 *
 * `\(inline\)` and `\[display\]`, the delimiters ChatGPT writes, work too. In
 * Markdown those are also escaped brackets, so `looksLikeTex` keeps prose such
 * as `\[1\]` or `\(optional\)` as text.
 *
 * `source` is what a formula with an error shows; it defaults to dollar form.
 */
export function renderTex(tex: string, display: boolean, source?: string): string {
  const shown = source ?? (display ? `$$${tex}$$` : `$${tex}$`);
  return `${MATH_OPEN}${renderKatex(tex, display, shown)}${MATH_CLOSE}`;
}

/** Comment markers around rendered math, so the word count can skip it. */
export const MATH_OPEN = "<!--math-->";
export const MATH_CLOSE = "<!--/math-->";

function renderKatex(tex: string, display: boolean, source: string): string {
  try {
    const html = katex.renderToString(tex, {
      displayMode: display,
      throwOnError: true,
      strict: false,
      trust: false,
      output: "htmlAndMathml",
    });
    return display ? `<div class="math math-display">${html}</div>` : `<span class="math">${html}</span>`;
  } catch (err) {
    const message = err instanceof Error ? err.message.replace(/^KaTeX parse error: /, "") : String(err);
    const tag = display ? "div" : "span";
    return (
      `<${tag} class="math math-error${display ? " math-display" : ""}" title="${escapeHtml(message)}">` +
      `${escapeHtml(source)}</${tag}>`
    );
  }
}

interface MathToken {
  type: "mathInline" | "mathBlock";
  raw: string;
  tex: string;
}

const BLOCK_RE = /^ {0,3}\$\$([\s\S]+?)\$\$[ \t]*(?:\n+|$)/;
const INLINE_RE = /^\$(?!\s)((?:\\.|[^\\$\n])+?)(?<!\s)\$(?!\d)/;

// Bracket delimiters. A backslash always takes the next character with it, so
// the row break in `\\[4pt]` neither opens nor closes a formula. A block may
// not contain another `\[`, so an unclosed one cannot swallow the next formula.
const BRACKET_BLOCK_RE = /^ {0,3}\\\[((?:\\[^[\]]|[^\\])+)\\\][ \t]*(?:\n+|$)/;
const BRACKET_INLINE_RE = /^\\\[((?:\\[^\]]|[^\\])+)\\\](?![(\[:])/;
const PAREN_INLINE_RE = /^\\\(((?:\\[^)]|[^\\])+)\\\)/;

/** Whether the text between bracket delimiters is a formula, not escaped prose. */
function looksLikeTex(body: string, square: boolean): boolean {
  const tex = body.trim();
  if (!tex) {
    return false;
  }
  // ChatGPT leaves blank lines inside long formulas. Accept them only when both
  // delimiters sit on their own lines around TeX commands, with no inline math:
  // anything else is more likely an unclosed `\[` followed by prose.
  if (/\n[ \t]*\n/.test(tex)) {
    return /^[ \t]*\n[\s\S]*\n[ \t]*$/.test(body) && /\\[A-Za-z]/.test(tex) && !/(?<!\\)\\\(/.test(tex);
  }
  // A command, a superscript, a braced subscript or a spaced equals sign.
  if (/\\[A-Za-z]|\^|_\{|\s=\s/.test(tex)) {
    return true;
  }
  // A long word, or two words in a row. (`ABCD` can be a shape, so capitals pass.)
  if (/[\p{Ll}\p{Lo}]{4}|\p{L}{2,}\s+\p{L}{2,}/u.test(tex)) {
    return false;
  }
  // `\[1\]` and `\[x\]` are usually a citation and a task box, while ChatGPT
  // puts spaces or line breaks inside `\[ … \]`.
  return !square || /^\s[\s\S]*\s$/.test(body) || /[=+<>]/.test(tex);
}

/** First `$` not escaped by a backslash. */
function firstDollar(src: string): number | undefined {
  for (let i = src.indexOf("$"); i >= 0; i = src.indexOf("$", i + 1)) {
    let slashes = 0;
    for (let j = i - 1; j >= 0 && src[j] === "\\"; j--) {
      slashes++;
    }
    if (slashes % 2 === 0) {
      return i;
    }
  }
  return undefined;
}

export const mathExtension: MarkedExtension = {
  extensions: [
    {
      name: "mathBlock",
      level: "block",
      start: (src: string) => {
        const m = /^ {0,3}(?:\$\$|\\\[)/m.exec(src);
        return m ? m.index : undefined;
      },
      tokenizer(src: string) {
        const bracket = BRACKET_BLOCK_RE.exec(src);
        const m = bracket && looksLikeTex(bracket[1], true) ? bracket : BLOCK_RE.exec(src);
        if (!m || !m[1].trim()) {
          return undefined;
        }
        const token: MathToken = { type: "mathBlock", raw: m[0], tex: m[1].trim() };
        return token;
      },
      renderer: (token) => renderTex((token as unknown as MathToken).tex, true, token.raw.trim()) + "\n",
    },
    {
      name: "mathInline",
      level: "inline",
      start: (src: string) => {
        const found = [firstDollar(src), src.indexOf("\\("), src.indexOf("\\[")].filter(
          (i): i is number => i !== undefined && i >= 0
        );
        return found.length ? Math.min(...found) : undefined;
      },
      tokenizer(src: string) {
        const paren = PAREN_INLINE_RE.exec(src);
        if (paren && looksLikeTex(paren[1], false)) {
          const token: MathToken = { type: "mathInline", raw: paren[0], tex: paren[1].trim() };
          return token;
        }
        const square = BRACKET_INLINE_RE.exec(src);
        if (square && looksLikeTex(square[1], true)) {
          const token: MathToken = { type: "mathInline", raw: square[0], tex: `\\displaystyle ${square[1].trim()}` };
          return token;
        }
        // `$$x$$` written inline is display math in a paragraph.
        const display = /^\$\$(?!\s)([^$\n]+?)(?<!\s)\$\$/.exec(src);
        if (display) {
          const token: MathToken = { type: "mathInline", raw: display[0], tex: `\\displaystyle ${display[1]}` };
          return token;
        }
        const m = INLINE_RE.exec(src);
        if (!m) {
          return undefined;
        }
        const token: MathToken = { type: "mathInline", raw: m[0], tex: m[1] };
        return token;
      },
      renderer: (token) => renderTex((token as unknown as MathToken).tex, false, token.raw),
    },
  ],
};
