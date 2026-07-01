import React from 'react';

/**
 * Tabs — underline tab bar. Active tab: ink label + red underline.
 * Controlled via `value`/`onChange`; renders the active panel from `items`.
 */
export function Tabs({ items = [], value, onChange, style = {}, ...rest }) {
  const [internal, setInternal] = React.useState(value ?? (items[0] && items[0].id));
  const active = value ?? internal;
  const set = (id) => { setInternal(id); onChange && onChange(id); };
  const current = items.find((i) => i.id === active);
  return (
    <div style={style} {...rest}>
      <div role="tablist" style={{ display: 'flex', gap: 'var(--space-6)', borderBottom: '1px solid var(--border-subtle)' }}>
        {items.map((it) => {
          const on = it.id === active;
          return (
            <button
              key={it.id} role="tab" aria-selected={on} onClick={() => set(it.id)}
              style={{
                position: 'relative', border: 'none', background: 'none', cursor: 'pointer',
                padding: '0 0 12px', font: `var(--fw-semibold) var(--fs-body)/1 var(--font-sans)`,
                letterSpacing: 'var(--ls-tight)',
                color: on ? 'var(--text-strong)' : 'var(--text-muted)',
                transition: 'color var(--dur-fast)',
              }}
            >
              {it.label}
              <span style={{
                position: 'absolute', left: 0, right: 0, bottom: -1, height: 2,
                background: on ? 'var(--brand)' : 'transparent',
                transition: 'background var(--dur-fast)',
              }} />
            </button>
          );
        })}
      </div>
      {current && current.content != null && (
        <div role="tabpanel" style={{ paddingTop: 'var(--space-5)' }}>{current.content}</div>
      )}
    </div>
  );
}
