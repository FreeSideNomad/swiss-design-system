**DataTable** — dense, sortable table. Mark numeric/code columns `mono` and `align:'right'` for tabular figures. Use `render` for chips/currency cells.

```jsx
<DataTable
  columns={[
    { key:'route', header:'Route' },
    { key:'rev', header:'Revenue', align:'right', mono:true,
      render:r => <CurrencyValue amount={r.rev} size="sm" /> },
    { key:'lf', header:'Load factor', align:'right', mono:true, render:r => r.lf+'%' },
  ]}
  rows={rows} zebra />
```
