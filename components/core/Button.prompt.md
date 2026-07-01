**Button** — SWISS primary action. Use `primary` (signal red) for the single key action per view; `secondary` for supporting actions; `ghost` for low-emphasis; `danger` for destructive/alert actions.

```jsx
<Button variant="primary" size="md">Search flights</Button>
<Button variant="secondary" iconLeft={<Icon name="plane" />}>Manage booking</Button>
<Button variant="ghost" size="sm">Cancel</Button>
```

Props: `variant` (primary·secondary·ghost·danger), `size` (sm·md·lg), `block`, `disabled`, `iconLeft`/`iconRight`.
