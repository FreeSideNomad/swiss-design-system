**Dialog** — centred modal. Controlled with `open`/`onClose`; Esc and backdrop click close it.

```jsx
<Dialog open={open} onClose={close} title="Fare conditions"
  footer={<><Button variant="ghost" onClick={close}>Close</Button><Button onClick={confirm}>Select fare</Button></>}>
  <p>Changes permitted for a fee…</p>
</Dialog>
```
