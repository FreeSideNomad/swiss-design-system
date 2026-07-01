**Tabs** — underline tab bar. Pass `items` with `{id,label,content}`. Uncontrolled by default; add `value`/`onChange` to control.

```jsx
<Tabs items={[
  {id:'flights', label:'Flights', content:<FlightsPanel/>},
  {id:'hotel', label:'Hotel + Flight'},
  {id:'car', label:'Car'},
]} />
```
