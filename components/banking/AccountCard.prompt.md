**AccountCard** — account summary tile for commercial-banking dashboards. Composes CurrencyValue + IBAN.

```jsx
<AccountCard name="Business Current" type="CHF Account"
  iban="CH9300762011623852957" balance={1284500.20} available={1250000} />
<AccountCard name="USD Operating" currency="USD" balance={342100} selected onClick={pick} />
```
