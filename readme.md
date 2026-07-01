# SWISS — a design system in the International Typographic Style

A design system built on the **Swiss International Typographic Style** (a.k.a.
Swiss Style / Swiss Design): the mid-century Zurich–Basel school of
Müller-Brockmann, Armin Hofmann, Emil Ruder, Max Bill and Karl Gerstner.
Its principles — **objective clarity, the mathematical grid, flush-left
neo-grotesque type, and one decisive accent colour** — are applied here to two
modern product surfaces:

- **Commercial banking portal** — accounts, statements, payments/transfer.
- **Data engineering console** — warehouse tables, pipeline runs, monitoring.

> Not a specific corporate brand — this is the *design language* of Swiss Style,
> made into reusable tokens, components and screens.

---

## 1. What the Swiss Style means here

The movement (1950s–70s) prized **rationalism over decoration**. Design is a
neutral, honest carrier of information:

- **The grid is the system.** Everything sits on a mathematical column/baseline
  grid (Müller-Brockmann, *Grid Systems in Graphic Design*). Alignment is not
  optional — it's the aesthetic.
- **Neo-grotesque type does the work.** Helvetica and Univers (both 1957) were
  the movement's voice. Type is set **flush-left, ragged-right**, never
  justified, never centred for body.
- **One accent colour.** Classically Swiss posters used **red + black on white**;
  Ledger applies the same discipline with a single **deep navy ink** accent,
  used sparingly and decisively — the one point of emphasis.
- **Objective imagery.** Photography over illustration; cropped decisively, often
  black-and-white or duotone. No ornament, no gratuitous effects.
- **Whitespace is structure**, not filler.

---

## 2. Content fundamentals — voice & tone

Copy is **objective, plain, and precise** — the verbal equivalent of the grid.

- **Person.** Neutral and direct. Address the user as **"you"**; the product is
  impersonal ("Payments", "Warehouse"). No marketing "we love…".
- **Casing.** UI labels in **sentence case** ("New payment", "Run history").
  Eyebrows / column headers / metadata labels in **UPPERCASE, wide-tracked**.
  Wordmark is uppercase.
- **Tone.** Factual, terse, unemotional. State the fact, not the feeling
  ("Transfer executed", "3 tables stale", "Balance CHF 1'284'500.20"). No
  exclamation marks, no hype adjectives.
- **Numbers & data (important).** Swiss numeric convention: apostrophe thousands
  grouping (`1'284'500.20`), 24-hour time (`14:05`), ISO-ish dates
  (`2 Jul 2026`). Currency code first (`CHF 890`). **All data is monospaced —
  see §3.**
- **Emoji.** None. Ever.
- **Examples.** *"Balance"* · *"Value date"* · *"Last run · 2m 14s"* ·
  *"Seat load factor 83.2%"* · *"Frozen"* · *"Reference: Invoice 2026-0148"*.

---

## 3. Visual foundations

### Typography — three families, a hard rule
- **`Geist`** (neo-grotesque, by Vercel) for everything editorial: display,
  headings, labels, body. Set flush-left, ragged-right. Display = weight 800/900,
  tight tracking (`-0.03em`); body = 400/500, line-height 1.5.
- **`Geist Mono`** (fixed-width) for **all data**. This is a defining rule of the
  system: **every number, code and machine value is monospaced and tabular** —
  currency amounts, IBANs, dates, times, references, row counts, byte sizes,
  IDs, hashes, durations, percentages, table cells. Use
  `font-variant-numeric: tabular-nums` and the `.mono` / `.swiss-mono` helper /
  `--font-mono`. When in doubt whether something is "data": if it's a value
  rather than prose, set it in the mono face.
- **`Source Serif 4`** — available via `--font-serif` for the occasional editorial
  serif moment (long-form, quotes). Used sparingly.
- All three ship from Google Fonts (source of truth: the Ledger repo).

### Colour
- **Ledger ink `#0b2545`** (deep navy) — the single accent. Brand mark, primary
  action, focus ring, selected state. One point of emphasis per view.
- **Ink `#201f1c`** on **warm-white** is the workhorse text pairing.
- **Warm sand neutral scale** (`--neutral-*`, Radix-sand inspired) for surfaces,
  hairlines, secondary text — slightly warm, never cool/blue-grey.
- **Red `#b91c1c` is destructive only** (delete, error, negative) — never brand.
- **Restrained status hues** — green `#166534` / amber `#854d0e` / blue (info) /
  red — for state only, muted.
- No gradients as decoration, no colour for its own sake.

### Grid, spacing & layout
- **4px base grid, 8px rhythm.** Containers max ~1200px. 12-column mental model.
- Strong **hairline rules** divide content; alignment is strict and visible.
- Asymmetric, left-aligned composition. Generous, structural whitespace.

### Shape, border, elevation
- **Small radii** (2/4/8px); pills only for chips/toggles. Nothing blobby.
- **Borders over shadows** — 1px hairlines are the primary separators.
  Elevation is subtle and cool (`--shadow-xs/-sm/-md`); no glow, no neumorphism.

### Motion & interaction
- **Crisp, quick, no bounce.** 200ms, decelerate easing. Fades / short slides.
- **Hover:** ink→lighter navy for primary; subtle sand fill otherwise.
- **Press:** darker navy, no springy scale.
- **Focus:** 2px navy ring, 2px offset. Transparency/blur only for sticky headers.

---

## 4. Iconography

- **Thin geometric line icons**, consistent stroke, matching the grotesque.
  No filled/duotone soup, no emoji, no hand-drawn marks.
- **Lucide** (`https://unpkg.com/lucide`) via the `Icon` component — geometry is
  read from the library, never hand-drawn. Substitute for a licensed set.
- Icons ride at 16–24px in `currentColor`, aligned to text. Common glyphs:
  `landmark`, `credit-card`, `arrow-left-right`, `database`, `git-branch`,
  `activity`, `search`, `user`, `chevron-down`, `check`, `x`.
- Brand mark: `SwissLogo` — a **navy square + heavy grotesque wordmark** (a
  Swiss-Style geometric lock-up). `assets/logo/` holds a red Swiss-cross
  national-symbol motif retained only as an optional decorative asset.

---

## 5. Index / manifest

Root:
- `styles.css` — global entry (import lines only). Link this one file.
- `tokens/` — `colors.css`, `typography.css`, `layout.css`, `fonts.css`, `base.css`.
- `assets/logo/` — brand/cross marks.
- `guidelines/` — foundation specimen cards (Design System tab).
- `components/` — reusable React primitives (below).
- `ui_kits/` — full-screen product recreations.
- `readme.md` (this file), `SKILL.md`.

Components (`components/`):
- **core/** — Button, IconButton, Icon, Badge, Tag, StatusPill, Divider, Avatar
- **forms/** — Input, Select, Checkbox, Radio, Switch, SegmentedControl
- **surfaces/** — Card, Tabs, Dialog, Toast, Tooltip
- **brand/** — SwissLogo
- **data/** — Stat, DataTable, Sparkline, DeltaIndicator, CurrencyValue,
  ProgressMeter, PipelineStatus, FreshnessBadge
- **banking/** — AccountCard, TransactionRow, PaymentCard, IBAN, TransferSummary

UI kits (`ui_kits/`):
- **banking/** — commercial banking portal (accounts, statement, transfer)
- **data-console/** — data engineering console (tables, runs, monitoring)

---

## 6. Substitutions / caveats (help me make this perfect)

- **Type is ground truth** — `Geist`, `Geist Mono`, `Source Serif 4`, taken from
  the Ledger repo (`apps/web/src/index.css`), loaded from Google Fonts. Swap to
  self-hosted files for production/offline (no local `@font-face` binaries ship).
- **Colour is ground truth** — navy ink `#0b2545`, warm sand neutrals, and the
  status hues are lifted from the repo's `@theme` block.
- **Icons:** **Lucide** via CDN as the line-icon set (not specified in the repo).
- **Brand mark:** `SwissLogo` (navy square + grotesque wordmark) is our own
  interpretation — replace with official Ledger artwork if there is one.
