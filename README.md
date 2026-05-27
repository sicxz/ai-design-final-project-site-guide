# AI+Design Project Site Builder

This mini-site is a static assignment guide for an AI+Design course. It helps students move through the final project-site workflow one step at a time, from organizing Milanote to publishing with GitHub Pages. The final student site must operate as a case study, portfolio piece, process share, and product highlight.

## Open locally

Open `index.html` in a browser. No install, build step, or local server is required.

## Edit the guide

- Edit step content in the `steps` array in `script.js`.
- Edit prompt cards in the `prompts` array in `script.js`.
- Edit layout, color, spacing, and responsive behavior in `style.css`.
- Keep `index.html`, `prompts.html`, `style.css`, and `script.js` in the same folder so the links work on GitHub Pages.

Checklist progress is saved in the browser with `localStorage`, so each student sees progress on their own device.

## Publish with GitHub Pages

1. Put these files in a GitHub repository.
2. Commit the changes.
3. Push to GitHub.
4. In the repository, go to Settings > Pages.
5. Choose the main branch and root folder.
6. Save, wait a few minutes, then open the live GitHub Pages URL.

## Files included

- `index.html` - page structure and app containers
- `prompts.html` - standalone prompt library page
- `style.css` - visual design and responsive layout
- `script.js` - step data, prompt data, rendering, copy buttons, and saved checklist progress
- `README.md` - project notes and publishing instructions
