# Banking Portal — UI kit

A commercial banking portal in the Swiss International Typographic Style.

- **App.jsx** — the whole click-through: sidebar + topbar shell and three screens
  (Overview, Account statement, New payment flow). Composes design-system
  primitives (`AccountCard`, `TransactionRow`, `TransferSummary`, `Stat`,
  `CurrencyValue`, `IBAN`, `Tabs`, `Toast`, …).
- **index.html** — mounts the app; link `styles.css` + `_ds_bundle.js`.

Interactions: click an account → statement detail; **New payment** → form →
review (`TransferSummary`) → confirm → success toast. All monetary/technical
values are set in the fixed-width (mono) face with tabular figures.
