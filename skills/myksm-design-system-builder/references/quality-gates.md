# Quality gates for a MyKSM-style design-system page

Use this alongside SKILL.md when the page is ready for review.

## Scope and truthfulness

- [ ] Every named component from the agreed inventory exists in the directory.
- [ ] Full interactive pages appear only for components with permission + evidence + real demos.
- [ ] Other slots are visibly empty ("Empty slot"), not fake placeholders with invented copy.
- [ ] Every API example is labelled a proposal/草稿 unless the code shows it already exists.
- [ ] No vendor name, logo or documentation copy appears without permission.
- [ ] Private designs, full preview libraries, fonts and artwork are absent from the public export unless the user explicitly licensed them.

## Source fidelity

- [ ] Code-derived tokens/sizes include source path + line/selector.
- [ ] Screenshot-derived values note the image and measured coordinates.
- [ ] Docs-derived rules link to section/paragraph.
- [ ] Conflicts have a stated precedence (code behaviour → screenshot appearance → docs intent).

## Interaction and accessibility

- [ ] Every interactive control works with mouse and keyboard.
- [ ] All focusable controls have visible focus (`:focus-visible`).
- [ ] Inputs/labels are associated; icons-only buttons have `aria-label`; toggles use `aria-pressed`/`aria-checked`.
- [ ] Dialogs/tabs use the correct roles, tab semantics or labelled regions where implemented.
- [ ] Live preview stages meet ≥4.5:1 for normal text; default-accent filled elements use white text as requested.
- [ ] `prefers-reduced-motion` is respected through CSS media query where animations exist.

## Render evidence

Run in a real browser at 1440×1000 and 390×844:

- [ ] No horizontal page overflow.
- [ ] Preview canvases do not clip content horizontally at 390px.
- [ ] No runtime exceptions or failed assets (including favicon).
- [ ] Theme light ↔ dark: docs readable; live stage remains legible.
- [ ] Language ZH ↔ EN: routes, headings, titles, search placeholder and metadata switch; switching back restores Chinese.
- [ ] Every slot route opens; empty slots do not show a fake preview.
- [ ] Refresh/deep-link with `#/components/<slug>` works.
- [ ] If hosting via Artideck, `adeck check --artifact html/<id>` is clean.

## Hand-over

- [ ] README states: included demos, empty slots on purpose, run command, file map, license/code-content boundary.
- [ ] LICENSE and NOTICE match the actual content (public code only, no private design grant).
- [ ] GitHub repository is public only after the user asked for open source.
- [ ] Installed skill copy is identical to the repository copy (if installed globally).
