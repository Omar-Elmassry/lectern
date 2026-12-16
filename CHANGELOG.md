# Changelog

All notable changes to Lectern are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.3.0] - 2026-12-16

### Added

- Math copied from ChatGPT: `\(…\)` inline and `\[…\]` for display math now render, next
  to `$…$` and `$$…$$`. Escaped brackets in ordinary text, such as `\[1\]` or
  `\(optional\)`, stay text.

## [1.2.1] - 2026-11-19

### Changed

- The README shows right-to-left text: an Arabic note with the outline pinned, Arabic
  beside English, a diff of an Arabic note and a short Arabic example. The demo GIF now
  ends on an Arabic section.

## [1.2.0] - 2026-11-19

### Added

- **Right-to-left text.** Notes in Arabic and other languages written in the Arabic
  script (Persian, Urdu, Pashto, Kurdish, Sindhi, Punjabi and more) read right to left.
  Each heading, paragraph, list, quote, callout and table takes the direction most of
  its letters are written in, so notes that mix Arabic and English work with no setting.
  Bullets, task boxes, quote bars, callout bars and outline indents move to the right
  side with the text. Code blocks, inline code, math and diagrams always stay left to
  right. Mind map labels in Arabic keep their word order.
- Arabic fonts in the default font list for macOS (Geeza Pro) and Linux (Noto Sans Arabic).
- `sample/notes/Arabic.md`, a mixed Arabic and English note for trying this out.

### Fixed

- Word highlights in diffs no longer split Arabic words that have short vowel marks
  (harakat), or Persian words with a zero-width non-joiner.

## [1.1.0] - 2026-11-02

### Added

- **Reading-view diffs.** In a diff of a Markdown file, `Ctrl+Alt+R` or the book icon
  shows the old and new versions as reading pages side by side: added blocks in green,
  removed blocks in red, changed words highlighted, and both sides scrolling together.
  Everything on the left is the old text (red) and everything on the right is the new
  text (green). A task box that was ticked or unticked gets a ring, and done tasks are
  not struck through in a diff, so a line through text always means "removed".
  A bar at the top counts the changes, jumps between them (`Alt+Up` / `Alt+Down`) and
  goes back to the text diff.
- **Lectern: Toggle Opening Markdown Changes in Reading View** makes Source Control open
  Markdown changes in the reading view by default.
- **Mind map.** A button at the top of the outline (or **Lectern: Show Mind Map**) shows
  the note's headings as a tree growing out from the title. Click a heading to jump to
  it, fold branches, zoom and move around.
- **Pin the outline.** A pin button keeps the outline open beside the text; the new
  `lectern.outlinePinned` setting remembers it.
- Diffs work for changes from VS Code's Source Control and for commits opened from
  GitLens.

## [1.0.1] - 2026-10-22

### Fixed

- The VS Marketplace badges on the extension page no longer show "retired badge".

### Changed

- The README links to GitHub Releases, where every version's VSIX can be downloaded,
  and lists the editors built on VS Code that Lectern works in (Cursor, Windsurf,
  Antigravity, VSCodium).

## [1.0.0] - 2026-10-21

The first release of Lectern: a calm, distraction-free reading view for Markdown.

### Reading

- Opens `.md`, `.markdown` and `.mdx` files as a clean reading page in the same tab.
  `Ctrl+Alt+R` / `Cmd+Alt+R`, the book button in the editor title bar, or the Explorer
  menu switches to it; the same shortcut goes back to the source.
- Five palettes: Editor (follows your VS Code theme), Light, Sepia, Dark and Black, with
  High Contrast support.
- In-view settings panel for palette, font (Sans / Serif / Mono), text size, line width
  and line spacing, saved as regular `lectern.*` settings.
- Outline panel that tracks the current section, a reading-progress bar, and a word
  count with reading time.
- Live updates while you edit the source in a split editor.
- Requires VS Code 1.82 or newer.

### Markdown

- GitHub Flavored Markdown: tables, task lists, strikethrough, autolinks.
- Syntax-highlighted code blocks (35+ languages) with a language label and copy button.
- Obsidian callouts, including foldable ones (`[!tip]-` / `[!tip]+`), and GitHub alerts
  (`> [!WARNING]`).
- **Math** with KaTeX: `$inline$`, `$$display$$` and ```` ```math ```` blocks. Dollar
  amounts like "$5 and $10" stay text; `\$` is a literal dollar.
- **Mermaid diagrams** (```` ```mermaid ````), drawn in the reading palette and redrawn
  when it changes. Mermaid only loads for notes that contain a diagram.
- **Full-screen diagram viewer**: click a diagram to zoom (wheel, buttons, `+`/`-`),
  pan (drag, arrow keys), fit (`0`) and close (`Esc`).
- **Emoji shortcodes** (`:rocket:`, `:+1:`, …) from GitHub's list.
- YAML front matter shown as a properties block, with tags as chips.
- Click an image to view it full window.

### Notes and links

- Clickable task lists: ticking a box updates `[ ]` / `[x]` in the file.
- Wiki links and embeds: `[[Note]]`, `[[Note#Heading]]`, `[[Note|label]]`,
  `![[image.png|300]]`, videos and folder paths, resolved across the workspace. Missing
  notes get a dashed underline.
- Links to other Markdown files open in Lectern, at the `#heading` if there is one; web
  links open in the browser.

### Accessibility and safety

- Keyboard and screen-reader friendly panels and viewer, visible focus, and reduced
  motion when the OS asks for it.
- Scripts in Markdown never run, links can't trigger VS Code commands, and formulas and
  diagrams can't add links or scripts.

[Unreleased]: https://github.com/Omar-Elmassry/lectern/compare/v1.3.0...HEAD
[1.3.0]: https://github.com/Omar-Elmassry/lectern/compare/v1.2.1...v1.3.0
[1.2.1]: https://github.com/Omar-Elmassry/lectern/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/Omar-Elmassry/lectern/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/Omar-Elmassry/lectern/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/Omar-Elmassry/lectern/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/Omar-Elmassry/lectern/releases/tag/v1.0.0
