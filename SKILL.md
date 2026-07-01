---
name: swiss-design
description: Use this skill to generate well-branded interfaces and assets for the Ledger financial-operations platform, in its Swiss/International Typographic Style (grid systems, neo-grotesque type, deep-navy ink accent, warm sand neutrals, fixed-width data). For production or throwaway prototypes/mocks. Contains design guidelines, colours, type, fonts, assets, and UI kit components (commercial banking + data engineering).
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this style.

Key rules to honour:
- **Grid + flush-left neo-grotesque type** (Geist; Source Serif 4 for occasional serif).
- **One accent colour** — Ledger ink (deep navy) `#0b2545` on ink/warm-white, used sparingly. Red `#b91c1c` is destructive only.
- **All data is monospaced** (Geist Mono, tabular figures): money, IBANs, dates,
  times, counts, IDs, codes, durations, percentages.
- **Borders over shadows**, small radii (4px), crisp/no-bounce motion, no emoji, no gradients.

Components load via `_ds_bundle.js` under `window.SWISSDesignSystem_06a3a3`; tokens
live in `styles.css`. UI kits under `ui_kits/` show full screens (banking portal,
data console).

If the user invokes this skill without other guidance, ask them what they want to
build or design, ask some questions, and act as an expert designer who outputs HTML
artifacts _or_ production code, depending on the need.
