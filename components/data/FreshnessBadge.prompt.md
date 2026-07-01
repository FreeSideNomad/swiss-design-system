**FreshnessBadge** — how recently a dataset/table updated. Tone auto-shifts with `ageMinutes`.

```jsx
<FreshnessBadge ageMinutes={4} />        {/* green · 4m ago */}
<FreshnessBadge ageMinutes={95} />       {/* amber · stale */}
<FreshnessBadge ageMinutes={2000} />     {/* red · 1d ago */}
```
