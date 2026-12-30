# Project Rules

## Git Branch & Deployment Workflow

This repository deploys automatically to `playground.hyuni.dev` via GitHub Pages whenever changes are pushed to `main`.

1. **Always work on `development`:** Create or switch to the `development` branch before making any edits or commits. Never commit directly to `main`.
2. **Deploy only on explicit request:** Do **not** merge into `main` or push to `origin/main` unless the user explicitly asks to deploy.
3. **Deployment procedure (when requested):**
   - Merge `development` into `main` and push `origin/main`.
   - Switch back to `development` immediately afterward so future work stays on `development`.

---

## Shared Theme, Header & Language Rules

All projects in this repository must share the unified dark studio theme, sticky navigation header, and `KO`/`EN` language switcher:

1. **Shared assets:** Load `../shared/playground.css` (or `shared/playground.css` at root) before project-specific CSS, and include the Google/CDN fonts (`Pretendard Variable`, `Outfit`, `JetBrains Mono`).
2. **Unified header:** Place `<div id="pg-header" data-project="<id>" data-root="../"></div>` followed by `<script src="../shared/playground.js"></script>` at the top of `<body>`.
3. **Theme tokens:** Use `--pg-*` CSS custom properties from `shared/playground.css` for backgrounds, surfaces, borders, text, radii, and fonts. Scope project resets so they do not override `.pg-header` styles.
4. **Language support (KO/EN):** Register project translations via `window.Playground.registerI18n({ ko: {...}, en: {...} })`, mark static elements with `data-i18n*` attributes, and listen to the `playground:langchange` event for dynamic UI updates.
5. **Unified footer & content readiness:** `shared/playground.js` automatically appends the unified `.pg-footer` (`Privacy Policy` / `Contact`). Include a concise `.pg-guide` (rules/how-to + FAQ) section on app pages for search quality and ad-review readiness, and wrap any future banner ads in `.pg-ad-slot` to prevent layout shift (CLS).

---

## SEO Rules

Every page and new subproject must include complete search and social metadata:

1. **Head metadata:** Set `<meta name="description">`, `<meta name="robots" content="index, follow, max-image-preview:large">`, `<meta name="theme-color" content="#0b0f19">`, `<link rel="canonical" href="https://playground.hyuni.dev/<path>/">`, `<link rel="manifest" href="../site.webmanifest">`, and `<link rel="apple-touch-icon" href="../shared/icon-512.png">`.
2. **Social previews:** Add Open Graph (`og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `og:image:width`, `og:image:height`, `og:locale`) and Twitter Card (`summary_large_image`) tags pointing to a `1200×630` image under `shared/`.
3. **Structured data:** Include a valid `<script type="application/ld+json">` block (`WebApplication`/`VideoGame` + `BreadcrumbList`).
4. **Sitemap & dynamic meta:** Register every new subproject URL in `sitemap.xml` and provide `pageTitle` and `pageDescription` in both `ko` and `en` inside `Playground.registerI18n(...)`.

---

# Update Playground Index

This file contains instructions for the AI assistant to maintain the `index.html` file.

**User Prompt:**
"Please run the instructions in `Gemini.md` to update the playground index."

## System Instructions

Whenever a new subproject folder is added to this workspace, update the `index.html` file to include a link to the new project by following these steps:

1. **Scan for Projects:** List the directories in the root of the workspace.
2. **Filter:** Ignore any hidden directories (like `.git`, `.vscode`, `.gemini`), dependency folders (like `node_modules`), the `shared` assets directory, and utility pages like `privacy`.
3. **Compare with Index:** Check the `<main class="projects-grid">` section of `index.html` to see which projects already have cards.
4. **Add Missing Cards:** For every valid project folder that is missing from the `index.html`, create a new HTML card block.
5. **Content Generation:**
    - **URL:** Use the exact folder name followed by a slash (e.g., `href="folder-name/"`).
    - **Title:** Derive a clean title from the folder name (e.g., capitalize words, replace hyphens with spaces).
    - **Description:** If the folder contains a `README.md`, read it to summarize a short description. If not, generate a relevant or generic one-sentence description.
    - **Icon:** Pick a relevant emoji for the `<span class="project-icon">` element based on the project's name.
6. **HTML Structure:** Ensure any new cards strictly follow the existing CSS structure and classes, with `data-i18n` attributes for KO/EN localization:
    ```html
    <a href="folder-name/" class="project-card" id="folder-name-link">
        <div class="project-card-head">
            <span class="project-icon" aria-hidden="true">🚀</span>
            <h2 class="project-title" data-i18n="folderNameTitle">Project Title</h2>
        </div>
        <p class="project-desc" data-i18n="folderNameDesc">Short description of the project.</p>
    </a>
    ```
7. **Placement:** Append new project cards to the end of `<main class="projects-grid">`.
8. **Preservation:** Do not alter the overarching design, CSS, header, or existing project cards.
