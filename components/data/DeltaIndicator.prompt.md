**DeltaIndicator** — signed change chip. Up green / down red / flat neutral. Use `invert` when down is good (cost, latency, error rate).

```jsx
<DeltaIndicator value={12.4} />
<DeltaIndicator value={-3.1} suffix="%" />
<DeltaIndicator value={-8} invert />   {/* cost fell — shown green */}
```
