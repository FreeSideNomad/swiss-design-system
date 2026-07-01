**Radio** — circular single-select. Share a `name` across a group.

```jsx
<Radio name="trip" value="return" checked={t==='return'} onChange={()=>setT('return')} label="Return" />
<Radio name="trip" value="oneway" checked={t==='oneway'} onChange={()=>setT('oneway')} label="One way" />
```
