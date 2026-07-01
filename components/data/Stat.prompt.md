**Stat** — KPI tile for finance/ops dashboards. Label, large tabular value, optional delta + sparkline.

```jsx
<Stat label="Revenue (RASK)" value="8.42" unit="¢" delta={4.1} trend={[6,7,6,8,8,9]} />
<Stat label="Cost per ASK" value="6.10" unit="¢" delta={-2.3} invertDelta caption="vs. prior qtr" />
```
