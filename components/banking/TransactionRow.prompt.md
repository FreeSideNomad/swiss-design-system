**TransactionRow** — statement ledger entry. Positive `amount` = credit (green), negative = debit. Stack rows for a statement list.

```jsx
<TransactionRow description="Migros Zürich" counterparty="Card ••4821" date="28 Jun" category="card" amount={-84.60} balance={1249915.60} />
<TransactionRow description="Salary — ACME AG" date="25 Jun" category="salary" amount={9500} pending />
```
