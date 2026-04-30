# Project Memory — learning-web

## Stack
- HTML5, CSS3
- Tailwind CSS via CDN (https://cdn.tailwindcss.com)
- No build tools, no Node.js, no package manager

## Conventions
- Single-page sandbox for learning HTML/CSS/Tailwind patterns.
- Use Tailwind utility classes by default. Custom CSS only when utilities can't express the pattern.
- Semantic HTML — use `<header>`, `<main>`, `<nav>`, `<section>`, `<article>` appropriately, not `<div>` for everything.
- Accessibility basics: alt text on images, label associations on form inputs, sufficient color contrast (WCAG AA at minimum).
- Mobile-first responsive design.

## Out of Scope for Claude
- Do not introduce JavaScript frameworks (React, Vue, Svelte, etc.) without explicit confirmation.
- Do not propose moving off the CDN to a Tailwind build step unless I ask.
- Do not add Node.js, npm, or any package manager.
- Do not create deployment configs, CI/CD files, or backend code.

## Known Gotchas
- Tailwind CDN supports JIT mode and arbitrary values, but custom theme config requires inline `<script>` configuration before the CDN script loads.
- Browser cache can mask file changes — hard-refresh with Ctrl+Shift+R if styles don't update.