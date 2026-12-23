# My Kit Style Manual (MyKSM)

[English](README.md) · [简体中文](README.zh-CN.md) · [Live demo](https://syskuku.github.io/MyKSM/)

An open-source starter for building a **complete design-system webpage** from design documents, product screenshots and existing code.

It is a small, dependency-free static site: HTML + CSS + vanilla JavaScript. The shell includes a component directory, hash routing, search, a light/dark theme switch, a Chinese/English UI switch, code previews and three design-system voice variants.

> **This repository is a public starter, not the full private manual.**
> All 57 component slots are listed. Only **six** components have complete demo pages in this repository; the remaining 51 show an intentional **empty slot** page. The full MyKSM field guide and its visual content are not fully open-sourced.

## Run locally

No build step is needed.

```bash
python -m http.server 8080
# then open http://localhost:8080/#/overview
```

Or use any static file server. The page also works inside an Artideck HTML artifact; preferences simply stay in memory when storage is sandboxed.

## What is included

| Area | Included |
| --- | --- |
| Docs shell | Directory, hash routes, search (`Ctrl/⌘ K`), responsive layout |
| Theme | Khaki light theme + dark theme (`#themeToggle`, top right) |
| Language | Chinese / English UI switch (`#langToggle`, top right) |
| Demo components | Button, Checkbox, Switch, Badge, Tabs, Toast |
| Examples | `/variants` — Standard, Compact and Editorial voices of the same kit |
| Empty slots | All remaining component entries stay in the directory and lead to an empty-slot page |

The exact demo set is set in `data.js` (`"demo": true`). `previews.js` only contains the six demo interactions. Search across all 57 names still works.

## Structure

```
index.html         docs shell: topbar, sidebar, search dialog, toast region
styles.css         base docs-shell styles (public subset)
styles-v11.css     khaki theme, dark mode, topbar controls, variants page
demo.css           styles used by the six demo stages and empty slots
data.js            57 component slots + full metadata for the six demos
data-en.js         English metadata for the six demos
previews.js        six interactive preview implementations
app.js             router, sidebar, search, i18n/theme state, TOC
ui-en.js           English chrome labels
```

## Add your own component

1. Pick an empty slot in `data.js` and fill its `desc`, `usage`, `variants`, `states`, `a11y`, `props`, `related`, `code` and `api` fields from a real example. Set `demo: true` and remove `placeholder`.
2. Add a matching entry `P.<slug> = { html, bind(root) { ... } }` in `previews.js`.
3. Add styles inside `demo.css` (the live stage resets CSS variables to the light khaki theme).
4. If you want English metadata, add the slot to `data-en.js` and chrome labels to `ui-en.js`.
5. Check the route, the dark theme and a 390px viewport.

The skill now lives in its own repository: **[syskuku/myksm-design-system-builder](https://github.com/syskuku/myksm-design-system-builder)**. It contains the step-by-step workflow for going from design docs, screenshots and code files to a new manual like this one, plus a source-scan helper and quality checklist.

## Design tokens

Default accent: **khaki** `#827149`; background: warm paper `#F7F1E4`. Theme changes are CSS-variable based (`html[data-theme="dark"]`), and language changes are handled through `data-lang="en"` + a DOM dictionary for chrome plus `data-en.js` for component metadata.

The dark theme keeps the live preview stage light as a component specimen, while the docs surrounding it switch to dark paper.

## Content and license boundary

- **Code** in this repository is released under the MIT License (see [LICENSE](LICENSE)).
- **MyKSM name / brand**, the full private MyKSM field guide, and the full set of 57 designed demo pages are **not** part of the open-source grant. See [NOTICE.md](NOTICE.md).
- No third-party font or private image asset is required for this starter.
- English copy in `data-en.js` and `ui-en.js` is a best-effort machine-assisted translation of the demo content and may be reviewed before production use.

## Credits

Built around a khaki/warm-paper visual language; the public starter includes only original shell code and the six demo samples described above.
