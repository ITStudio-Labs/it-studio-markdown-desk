# IT Studio Markdown Desk

Offline local Markdown reading desk with safe text rendering, outline navigation and standalone HTML export.

![Screenshot](docs/screenshot.png)

## Features
- Load local Markdown or paste input.
- Render headings, paragraphs, lists, fenced code and basic tables.
- Click the generated outline.
- Export a standalone HTML document; raw HTML is escaped.

## Run
Open index.html in a modern browser. No backend or dependencies.

Deliberately limited Markdown subset, not CommonMark-compliant. Inline formatting, active links, embedded images, Mermaid, nested lists and escaped table pipes are not implemented. Raw tags are rendered as text.

## Test
With Node.js 20+, run `node --test tests/test.js`.

MIT — Copyright © 2026 IT Studio.
https://itstudiosoft.com

