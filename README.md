# Basobox V3 — HTML/CSS-first

A lightweight static engineering portfolio and Markdown knowledge base.

## Stack

- HTML5 for semantic structure and pages
- Custom CSS for responsive layout and light/dark themes
- Vanilla JavaScript for navigation, theme switching, and note discovery
- Markdown files for Lab Notes
- Marked + DOMPurify (pinned CDN versions) for browser-side Markdown rendering
- GitHub Pages for static hosting

No Jekyll, Astro, Node.js build, or Ruby runtime is required.

## Local preview

The site uses `fetch()` to load JSON and Markdown files. Do not open `index.html` with `file://`. Run a local static server from the repository root:

```bash
python3 -m http.server 8000
```

Open http://127.0.0.1:8000.

## Add a Lab Note

1. Create `content/notes/your-note-slug.md`.
2. Add its metadata to `data/notes.json` with a unique slug, title, ISO date, description, and tags.
3. Open `notes.html`; the index and search read metadata from JSON.
4. The article page loads the matching Markdown file at `note.html?slug=your-note-slug`.

Supports headings, lists, links, tables, blockquotes, and fenced code blocks. The renderer is loaded from pinned CDN URLs; internet access is required to render an article. For offline use, vendor the pinned Marked and DOMPurify distributions under `assets/js/vendor/` and update script paths.

## Project status policy

Use PLANNED, IN PROGRESS, and COMPLETED accurately. Do not present planned work as completed.
