# AGIOne Documentation Agent Rules

## Scope

These rules apply to this documentation repository.

Before modifying any file in this repository, read:

1. `README.md` for the current repository structure, commands, and content rules.
2. `GUIDE.md` for VitePress maintenance, navigation, configuration, deployment, and user-guide scenario conventions.

Before creating, replacing, or cropping screenshots, read [SCREENSHOT_GUIDE.md](SCREENSHOT_GUIDE.md)
and prefer `scripts/render-shot.py` to ad-hoc Playwright scripts. Capture dialogs, drawers,
and single cards as elements. Measure the top-navigation crop from the live page; never
hard-code it. Run the guide's composition audit and review its findings, not just its exit code.

Before modifying either user-manual tree, also read
`USER_MANUAL_PAGE_STRUCTURE_GUIDE.md` completely:

- `docs/usermanual/`
- `docs/zh-CN/usermanual/`

For user-manual work, `USER_MANUAL_PAGE_STRUCTURE_GUIDE.md` is the canonical
source for page structure, content boundaries, bilingual alignment,
screenshots, masking, and acceptance requirements. If a general example in
`GUIDE.md` conflicts with the user-manual guide, follow the user-manual guide.

## User Manual Requirements

1. Preserve the established five-subsystem, role-group, and visible-menu hierarchy.
2. Change directories, sidebars, page ownership, or menu order only after verifying the affected role's visible left menu in the current AGIOne system.
3. Do not treat an internal route, configuration entry, or source-code path as proof that a user-visible manual page should exist.
4. Preserve the ten-section page structure defined in `USER_MANUAL_PAGE_STRUCTURE_GUIDE.md`.
5. Update the corresponding Chinese and English pages together.
6. Keep feature scope, operation order, parameter meaning, risk boundaries, and screenshot coverage aligned between languages.
7. Use light-theme screenshots.
8. Place each screenshot next to the page area or operation that it supports.
9. Include a corresponding screenshot for a critical visual transition when text alone cannot reliably locate it, including a new page, dialog, form, tab, detail view, or final confirmation.
10. Do not use screenshots as a substitute for executable written steps.
11. Use Gaussian blur only for actual Key values and telephone-number values.
12. Do not mask names, amounts, order numbers, status values, field labels, buttons, borders, or adjacent content.
13. Do not invent fields, operations, permissions, states, workflows, or menu entries that have not been verified in the current product.
14. Keep written steps and UI elements strictly aligned with adjacent screenshots. Never invent tabs, form sections, or wizard steps. When written content and screenshots conflict or are ambiguous, verify against the AGIOne Demo environment (`https://demo.agione.pro/`) using the corresponding role as the single source of truth (SSOT).
15. Do not duplicate screenshots within the same document. Never stack new and old screenshots of the same screen side-by-side (e.g., `manual-*.png` next to `*-list.png`). Do not use `::: details` containers to append duplicate screenshots.
16. Do not reuse full-page overview or list screenshots across multiple action subsections (such as delete, edit, or adjust). If a dedicated dialog/drawer screenshot is unavailable, provide clear written steps without repeating the overview image.
17. Avoid repetitive boilerplate captions (e.g., "上图展示...。重点核对目标对象、当前状态、字段和操作入口。"). Captions must explain specific fields, inputs, or critical actions shown in the image.
18. Every statement in `踩坑提示 / Pitfalls`, `结果校验 / Result Validation`, and `常见问题 / FAQ` must trace to evidence: a verbatim UI string, a screenshot taken from the current product, a recorded interaction, or another page in this repository.
19. Do not write causes, outcomes, error messages, or recovery steps that were not observed. When a behavior has not been verified, omit it instead of describing what it probably does. "It usually works like this" is not evidence.

## Navigation And Content

1. Keep English and Chinese paths and navigation entries aligned.
2. Maintain sidebars in `docs/.vitepress/theme/sidebar/en.ts` and `docs/.vitepress/theme/sidebar/zh.ts`.
3. Treat `docs/.vitepress/theme/navbar/en.ts` and `zh.ts` as the Preview navigation files.
4. For production navigation, update the applicable `*.main.ts` and `*.global.main.ts` templates as described in `GUIDE.md`.
5. Preserve the language-specific AGIOne URL rules documented in `README.md` and `GUIDE.md`.
6. Do not commit secrets, credentials, tokens, cookies, private keys, internal customer data, or real API keys.

## Required Workflow

Before editing user-manual content:

1. Inspect the Chinese page, English page, their screenshots, and nearby pages that use the same content pattern.
2. Check the current live UI (using Demo environment `https://demo.agione.pro/` as SSOT) when the requested change depends on current menu visibility, fields, behavior, permissions, or visual appearance.
3. Keep unrelated existing worktree changes intact.

After editing:

1. Check Chinese and English page correspondence.
2. Check modified image references, file existence, and filename casing.
3. Confirm screenshots use the light theme, serve the adjacent operation, and contain no duplicate or stacked images.
4. Confirm each screenshot is in the language of the page that embeds it: Chinese pages use the Chinese UI, English pages use the English UI. A Chinese screenshot inside an English page is a defect.
5. Confirm sensitive values follow the masking rules in `USER_MANUAL_PAGE_STRUCTURE_GUIDE.md`.
6. Confirm the screenshot requirements in `SCREENSHOT_GUIDE.md`: fixed viewport, left menu kept, top navigation cropped with the DOM-measured height, dialogs and drawers **captured as elements** (image width equals the element, never the viewport), and element captures saved with **transparent rounded corners** so no mask grey shows along the image edge.
7. Run the [build gates](#build-gates) below and review the final Git diff; exclude unrelated files.

## Build Gates

Run these commands from the GitHub documentation repository:

- Changes to either user-manual tree, **including text-only edits**: run `node scripts/check-manual-style.mjs` and the full documentation checks below. See `USER_MANUAL_PAGE_STRUCTURE_GUIDE.md` §10.9 for the style baseline.
- For other documentation changes, run the full checks unless the change only edits prose and does not affect links, images, paths, navigation, or build configuration, and no more specific rule requires a build. For that exception, still run `npm run check:docs-images` and `npm run check:docs-profile`; report that the build was not run and why.
- Full documentation checks: run `npm run check:docs-images`, then `npm run docs:build`. The build script checks source configuration, builds the site, then checks output links and configuration. Do not substitute a bare VitePress build.

Do not report the task as complete if a required check fails. If a check cannot
run because of the environment, state exactly what was not verified and why.
