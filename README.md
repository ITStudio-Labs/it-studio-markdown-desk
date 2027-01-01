# IT Studio Markdown Desk

Offline local Markdown reading desk with safe text rendering, outline navigation and standalone HTML export.

[![More free tools](https://img.shields.io/badge/More%20free%20tools-itstudiosoft.com-2678dd?style=for-the-badge)](https://itstudiosoft.com)

Made by **IT Studio Soft**. Want ready-to-use apps for your business? See our programs at [itstudiosoft.com](https://itstudiosoft.com).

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

