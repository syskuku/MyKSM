---
name: myksm-design-system-builder
description: Build a complete, themeable design-system documentation website from existing design docs, product screenshots and source code. Use when the user asks to turn a design system into a website, create a component manual/storybook-style page, extract design tokens from code/screenshots, or produce a MyKSM-style reference site.
description_zh: 从设计文档、界面截图与代码文件搭建完整的 MyKSM 设计系统网页。
description_en: Build a complete MyKSM-style design-system documentation website from design docs, screenshots and code.
version: 1.0.0
display_name: MyKSM 设计系统网页构建
display_name_en: MyKSM Design System Builder
visibility: public
---

# MyKSM Design System Builder

Turn **design documents + existing product screenshots + code files** into a complete, browsable design-system website. The default implementation is **My Kit Style Manual (MyKSM)**: a dependency-free static site with a component directory, interactive previews, theme switch and UI language switch.

The starter template lives in the same repository (at the repository root). If this skill is installed globally without the repo, read the starter from `https://github.com/syskuku/MyKSM` or ask the user for their local checkout.

## 0. Clarify just enough

Ask only what blocks the build:

- Which design system and which deliverables are public? Never copy a private design wholesale. If the user wants a public starter, keep all component slots but turn unauthorized/undesigned pages into **Empty slot** pages (recommended), or redesign those demos with clearly original content.
- What is the canonical source when docs, screenshots and code disagree?
  Default precedence: **code for current behavior → screenshot for visible layout → docs for intent**. State assumptions instead of inventing exact values.
- Is there a brand/name/theme? Defaults for MyKSM: khaki accent `#827149`, warm paper `#F7F1E4`, ink text, large editorial headings, modest white surfaces.

## 1. Inventory the sources

1. **Docs**: walk the documentation tree; extract component names, categories, usage rules, variants and a11y notes. Record the source file/paragraph for every item.
2. **Screenshots**: inspect all supplied images at full size. Record visible states (default/hover/focus/disabled/error), layout geometry, icons, density and copy. If exact pixels matter, measure in an image tool or use the supplied screenshot tooling; never estimate silently.
3. **Code**: read components, tokens, theme files and tests. Treat CSS custom properties, enum values and tests as hard evidence. Inspect at least the entry points, token source, one component implementation and one state test.

The optional helper lists candidate colors and component-like files:

```bash
python scripts/scan_design_sources.py <project-root> --json design-sources.json
```

It is a starting point, not a substitute for reading the sources.

## 2. Build a coverage ledger

Create one row per component: `name | category | docs | screenshot | code | demo-ready`. Deduplicate aliases. Decide the demo subset from evidence availability and permission. A complete navigation may have **57 slots** while only a few have full demo pages. Make missing slots visibly empty, not fake-complete.

Do not borrow another product's UI or copy its documentation. Use public component **inventory names/categories** only if the user asked for that inventory; write your own examples, visuals and descriptions.

## 3. Extract the design language

- Colors → semantic CSS custom properties (`--bg`, `--surface`, `--ink`, `--ink-soft`, `--accent`, `--accent-deep`, `--accent-soft`, `--line`, `--green`, `--red`, …). Keep one accent and one neutral ramp. Default-accent filled controls use white text when the user requires it.
- Type → display / section / body / caption scale with line-height and weight. Record responsive clamps.
- Space, radius and shadow → a small token scale. Keep all interactive hit areas ≥ 44dp where practical.
- Themes → override variables under `html[data-theme="dark"]`; keep live component preview stages light with their own variable reset if the surrounding docs go dark.
- Language → `data-lang="en"` on `<html>`, dictionary for chrome (`ui-en.js`), structural `data-en.js` for component metadata. Hide secondary Chinese labels with CSS in English mode. Generated translation is a draft; flag it for review.

## 4. Assemble the page

Start from the MyKSM starter and change the data/content, not the whole architecture unless needed:

- `index.html` — shell: brand, topbar, sidebar, search dialog, toast region.
- `app.js` — hash router (`#/overview`, `#/category/<id>`, `#/components/<slug>`, `#/variants`), directory, search, preference state, DOM localization, TOC.
- `data.js` — categories + component slots (`demo`, `placeholder`, metadata for completed pages).
- `data-en.js` / `ui-en.js` — English metadata and chrome labels.
- `previews.js` — only interactive demos that are actually implemented.
- `styles.css` + `styles-v11.css` + `demo.css` — shell, theme/variants, per-demo stage rules.

Required UX:

1. Overview hero + category overview + how-to-read + honest scope/boundary statement.
2. Search across all slots (Ctrl/⌘K); arrow keys, Enter, Escape.
3. Component page: large title, description, badges, meta grid, **interactive preview with Preview/Code tabs**, usage + states, accessibility notes, API draft, related components, prev/next.
4. Theme switch in the top-right (light/dark, persisted where storage is available) and language switch (ZH/EN); do not spend that slot on an unrelated external link.
5. A variants page with a few original examples of the same kit (e.g. Standard / Compact / Editorial) and token notes.
6. Empty-slot pages: keep the directory entry and title, show a clear "this slot is yours to fill" state with no fake preview or copied design.

Never claim an API draft is a published API. Never claim a preview is production UI.

## 5. Make it work and prove it

- Serve statically: `python -m http.server 8080`.
- Check live routes at desktop (~1440) and phone (~390): no horizontal overflow, no clipped text, no console errors, no missing assets.
- Exercise every implemented preview: click its buttons, toggle inputs, type text, open/close overlays, check focus labels.
- Toggle theme and language on overview, category, a component, and the variants page; switch back and confirm the restored language.
- Verify every slot route opens: completed demos render a preview; placeholders show the empty state.
- If hosted in Artideck: `adeck check --artifact html/<artifact-id>` must be clean, with browser runtime evidence.
- Capture at least the overview, one component preview and the variants page screenshots for the final report.

## 6. Package and hand over

Include `README.md`, `LICENSE` (code license), and a boundary notice that separates open-source program code from private brand/design content. Commit only the sanitized public subset; do not push internal previews for hidden slots. Include this skill directory in the repo for reuse.

Before publishing: inspect `git status`, scan for forbidden names/secrets, verify the public repo has no missing assets, and confirm the GitHub repository is public only after the user asked for it.

Report: live link, repo link, what is demoed, what is empty on purpose, test evidence, and any facts you could not verify.
