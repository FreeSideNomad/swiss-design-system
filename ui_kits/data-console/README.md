# Data Engineering Console — UI kit

A data-platform console in the Swiss International Typographic Style.

- **App.jsx** — the whole click-through: dark sidebar + topbar and four screens
  (Monitoring, Warehouse, Pipelines, Run detail). Composes `DataTable`,
  `PipelineStatus`, `FreshnessBadge`, `Stat`, `Sparkline`, `ProgressMeter`.
- **index.html** — mounts the app; link `styles.css` + `_ds_bundle.js`.

Interactions: Monitoring → click a run → Run detail (task graph); Warehouse table
listing with freshness + last-run status; Pipelines schedule table. Every value —
row counts, sizes, cron, durations, costs — is set in the fixed-width (mono) face
with tabular figures.
