# Project Rules

## Git Branch & Deployment Workflow

This repository deploys automatically to `playground.hyuni.dev` via GitHub Pages whenever changes are pushed to `main`.

1. **Always work on `development`:** Create or switch to the `development` branch before making any edits or commits. Never commit directly to `main`.
2. **Deploy only on explicit request:** Do **not** merge into `main` or push to `origin/main` unless the user explicitly asks to deploy.
3. **Deployment procedure (when requested):**
   - Merge `development` into `main` and push `origin/main`.
   - Switch back to `development` immediately afterward so future work stays on `development`.

---

# Update Playground Index

This file contains instructions for the AI assistant to maintain the `index.html` file.

**User Prompt:**
"Please run the instructions in `Gemini.md` to update the playground index."

## System Instructions

Whenever a new subproject folder is added to this workspace, update the `index.html` file to include a link to the new project by following these steps:

1. **Scan for Projects:** List the directories in the root of the workspace.
2. **Filter:** Ignore any hidden directories (like `.git`, `.vscode`, `.gemini`) or dependency folders (like `node_modules`).
3. **Compare with Index:** Check the `<main class="projects-grid">` section of `index.html` to see which projects already have cards.
4. **Add Missing Cards:** For every valid project folder that is missing from the `index.html`, create a new HTML card block.
5. **Content Generation:** 
    - **URL:** Use the exact folder name followed by a slash (e.g., `href="folder-name/"`).
    - **Title:** Derive a clean title from the folder name (e.g., capitalize words, replace hyphens with spaces).
    - **Description:** If the folder contains a `README.md`, read it to summarize a short description. If not, generate a relevant or generic one-sentence description.
    - **Icon:** Pick a relevant emoji for the `<span class="project-icon">` element based on the project's name.
6. **HTML Structure:** Ensure any new cards strictly follow the existing CSS structure and classes:
    ```html
    <a href="folder-name/" class="project-card">
        <span class="project-icon">🚀</span>
        <h2 class="project-title">Project Title</h2>
        <p class="project-desc">Short description of the project.</p>
        <span class="project-status">Completed</span>
    </a>
    ```
7. **Placement:** Insert new project cards *before* the generic "More Coming Soon" placeholder card, ensuring the placeholder stays at the end of the grid.
8. **Preservation:** Do not alter the overarching design, CSS, header, or existing project cards.
